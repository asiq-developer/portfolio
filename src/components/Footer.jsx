import React from 'react'

// Edit these to your real profiles.
const socials = [
  { name: 'GitHub', href: 'https://github.com/asiq-developer' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/mohammed-asiq-35ab0a243' },
  { name: 'Email', href: 'mailto:mohammedasiq4001@gmail.com' },
]

    const Footer = () => {
    const year = new Date().getFullYear()

    return (
    <footer id='footer' className="border-t border-line bg-page px-6 py-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 text-xs sm:text-sm">
        <a href="#home" className="text-muted">© {year} Mohammed Asiq</a>

        <ul className="flex gap-5">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={s.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="text-ink transition-colors hover:text-brand"
              >
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
   
  )
}

export default Footer
