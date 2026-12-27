export const siteUrl = 'https://magento-developer-portfolio.netlify.app/'

export const profile = {
  name: 'Usman Zaheer',
  title: 'Magento 2 Developer',
  // Typed out in turn in the hero.
  roles: [
    'Magento 2 Developer',
    'Theme Customization Expert',
    'Front-End Developer',
  ],
  email: 'usmanzaheer951@gmail.com',
  tagline:
    'I build and customize Magento 2 storefronts that load fast, fit every screen and are easy to use.',
  about:
    'I’m a Magento 2 Developer experienced in theme customization, front-end development and PHP. I focus on building fast, responsive and user-friendly websites.',
}

export const skills = [
  'Magento 2',
  'Magento Theme Customization',
  'PHP',
  'API Integration',
  'HTML',
  'CSS',
  'Responsive Design',
  'LESS',
  'JavaScript',
  'Performance Optimization',
  'Cross-Browser Compatibility',
  'Troubleshooting',
  'Teamwork',
] as const

// Oldest first, so the timeline reads downwards in time.
export const experience = [
  {
    role: 'Magento 2 Developer',
    company: 'Asquare Tec',
    location: 'Lahore',
    start: { label: 'July 2023', dateTime: '2023-07' },
    end: { label: 'April 2025', dateTime: '2025-04' },
    duties: [
      'Developed, customized and maintained responsive websites and web applications',
      'Customized Magento 2 themes, including layouts, templates and styling',
      'Built and customized Magento 2 functionality using PHP',
      'Built front-end components using HTML, CSS, LESS and JavaScript',
      'Implemented responsive, cross-browser compatible designs',
      'Integrated APIs and third-party services',
      'Optimized website performance and load times',
      'Troubleshot technical issues and collaborated with cross-functional teams',
    ],
  },
]

// Resolved at build time: undefined until a PDF is added to src/assets/cv.
export const cvUrl: string | undefined = Object.values(
  import.meta.glob<string>('./assets/cv/*.pdf', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
)[0]
