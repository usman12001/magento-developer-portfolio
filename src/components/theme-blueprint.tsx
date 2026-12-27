import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'

function Block({
  path,
  order,
  className,
  children,
}: {
  path: string
  order: number
  className?: string
  children?: React.ReactNode
}) {
  return (
    <div
      style={{ '--i': order } as CSSProperties}
      className={cn(
        'min-w-0 rounded-xl border border-dashed border-primary/45 bg-card p-3',
        className,
      )}
    >
      <p className="truncate font-mono text-[0.6875rem] leading-4 text-primary">
        {path}
      </p>
      {children}
    </div>
  )
}

const line = 'h-1.5 rounded-full bg-border'

/** Decorative wireframe of a Magento category page, labeled by template file. */
export function ThemeBlueprint() {
  return (
    <div
      role="img"
      aria-label="Wireframe of a Magento category page, with each block labeled by its template file"
      className="assemble grid grid-cols-[2fr_3fr] gap-2.5"
    >
      <Block path="html/header.phtml" order={1} className="col-span-2">
        <div className="mt-3 flex items-center gap-3">
          <div className="size-4 rounded-sm bg-brand" />
          <div className={cn(line, 'w-1/3')} />
          <div className={cn(line, 'ml-auto w-8')} />
          <div className={cn(line, 'w-8')} />
        </div>
      </Block>
      <Block path="layer/view.phtml" order={2}>
        <div className="mt-4 space-y-3">
          {['w-3/4', 'w-1/2', 'w-2/3', 'w-2/5', 'w-3/5'].map((width) => (
            <div key={width} className="flex items-center gap-2">
              <div className="size-2.5 shrink-0 rounded-[2px] border border-input" />
              <div className={cn(line, width)} />
            </div>
          ))}
        </div>
      </Block>
      <Block path="product/list.phtml" order={3}>
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <div key={item} className={item > 3 ? 'max-sm:hidden' : undefined}>
              <div
                className={cn(
                  'aspect-square rounded-lg',
                  item === 1 ? 'bg-brand' : 'bg-secondary',
                )}
              />
              <div className={cn(line, 'mt-2 w-4/5')} />
              <div className={cn(line, 'mt-1.5 w-2/5')} />
            </div>
          ))}
        </div>
      </Block>
      <Block path="html/footer.phtml" order={4} className="col-span-2">
        <div className="mt-3 grid grid-cols-3 gap-6">
          <div className={line} />
          <div className={line} />
          <div className={line} />
        </div>
      </Block>
    </div>
  )
}
