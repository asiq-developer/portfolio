import React, { useState, useEffect, useRef } from 'react'

const links = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
]

const focusRing =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [progress, setProgress] = useState(0)
  const [pill, setPill] = useState({ left: 0, width: 0 })
  const listRef = useRef(null)
  const itemRefs = useRef({})

  // Active section and scroll progress
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)

      let current = links[0].id
      links.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      })
      // A short last section still lights up at the bottom of the page
      if (max > 0 && window.scrollY >= max - 2) current = links[links.length - 1].id
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Slide the highlight under the active link
  useEffect(() => {
    const move = () => {
      const el = itemRefs.current[active]
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
    }
    move()
    const ro = new ResizeObserver(move)
    ro.observe(listRef.current)
    return () => ro.disconnect()
  }, [active])

  // Close the mobile menu on desktop width or Escape
  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="relative w-full overflow-hidden border-b border-white/10 bg-slate-900/85 shadow-xl shadow-blue-950/40 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className={`rounded-full px-3 py-2 font-mono text-lg font-bold text-white ${focusRing}`}
          >
            <span className="text-sky-400">&lt;</span>Asiq
            <span className="text-sky-400"> /&gt;</span>
          </a>

          <ul ref={listRef} className="relative hidden md:flex">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 rounded-full bg-white transition-all duration-300 motion-reduce:transition-none"
              style={pill}
            />
            {links.map((link) => (
              <li key={link.id} ref={(el) => (itemRefs.current[link.id] = el)} className="relative">
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? 'location' : undefined}
                  className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors ${focusRing} ${
                    active === link.id ? 'text-slate-900' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="/resume.pdf"
            download
            className={`hidden rounded-full border border-sky-400 px-4 py-2 text-sm font-medium text-sky-300 hover:bg-sky-400 hover:text-slate-900 lg:block ${focusRing}`}
          >
            Resume ↓
          </a>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className={`h-10 w-10 rounded-full border border-white/10 text-xl text-white md:hidden ${focusRing}`}
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <ul
          className={`overflow-hidden px-2 transition-all duration-300 motion-reduce:transition-none md:hidden ${
            open ? 'visible max-h-96 pb-2' : 'invisible max-h-0'
          }`}
        >
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 ${
                  active === link.id ? 'bg-white font-medium text-slate-900' : 'text-slate-300'
                }`}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Scroll progress */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-sky-400"
          style={{ transform: `scaleX(${progress})` }}
        />
      </nav>
    </header>
  )
}

export default Navbar
