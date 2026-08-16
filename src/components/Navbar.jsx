import { useEffect, useState } from 'react'
import { Menu, X, CalendarCheck } from 'lucide-react'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-forest shadow-xl' : 'bg-forest/95'
      }`}
    >
      <nav className="container mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/Logo.jpg"
            alt="ISHWOR RESTRO logo"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-brand"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold text-white sm:text-xl">
              ISHWOR RESTRO
            </span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Est. 1991 · Your Taste of the Himalayas
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-white/90 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden btn-forest lg:inline-flex">
            <CalendarCheck size={16} />
            Reserve Table
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-white transition-colors hover:bg-forest-dark md:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div
        className={`border-t border-brand/20 bg-forest-dark md:hidden ${
          open ? 'block' : 'hidden'
        }`}
      >
        <ul className="flex flex-col gap-1 px-4 py-4">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-2.5 text-sm font-medium text-white/90 transition-colors hover:bg-forest hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-forest w-full"
            >
              Reserve Table
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
