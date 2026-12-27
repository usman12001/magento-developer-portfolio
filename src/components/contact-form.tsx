import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { profile } from '@/content'

type State = 'idle' | 'pending' | 'success' | 'error'

// Static copy of this form that Netlify registers at deploy time. Field names
// here and there must match.
const endpoint = '/__forms.html'

export function ContactForm() {
  const [state, setState] = useState<State>('idle')
  const pending = state === 'pending'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const form = event.currentTarget
    const body = new URLSearchParams()
    new FormData(form).forEach((value, key) => body.append(key, String(value)))
    setState('pending')
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok) throw new Error('Submission failed')
      // Getting the untouched registration file back means nothing handled it.
      if (/\bdata-netlify\s*=/i.test(await response.text())) {
        throw new Error('Form handling is unavailable')
      }
      form.reset()
      setState('success')
    } catch {
      setState('error')
    }
  }

  return (
    <form
      name="contact"
      method="POST"
      action={endpoint}
      onSubmit={submit}
      onChange={() => {
        if (!pending) setState('idle')
      }}
    >
      <input type="hidden" name="form-name" value="contact" />
      <input
        type="hidden"
        name="subject"
        value="New portfolio message (%{submissionId})"
      />
      <p hidden>
        <label>
          Leave empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={pending} className="grid gap-6 sm:grid-cols-2">
        <legend className="sr-only">Your message</legend>
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            className="h-12 md:text-base"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            className="h-12 md:text-base"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            required
            maxLength={2000}
            className="min-h-36 md:text-base"
          />
        </div>
        <Button
          type="submit"
          className="h-13 rounded-full px-7 text-base font-semibold sm:justify-self-start"
        >
          {pending ? 'Sending…' : 'Send message'}
        </Button>
      </fieldset>
      <div aria-live="polite" className="mt-4 min-h-6">
        {state === 'success' && <p>Thanks, your message was sent.</p>}
        {state === 'error' && (
          <p className="text-destructive">
            Your message wasn’t sent. Everything you typed is still here, so
            please try again or email{' '}
            <a href={`mailto:${profile.email}`} className="underline">
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  )
}
