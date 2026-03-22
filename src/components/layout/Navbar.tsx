import { useState, useEffect } from 'react'
import logoImg from '../../assets/images/logo.jpg'

interface NavLink {
  label: string
  href: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Courses', href: '#courses' },
  { label: 'Teachers', href: '#teachers' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={[
        'fixed top-0 inset-x-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-[#f4cc00]/10 shadow-[0_4px_30px_rgba(244,204,0,0.06)]'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          className="flex-shrink-0 hover:opacity-85 transition-opacity group"
        >
          <img
            src={logoImg}
            alt="Bandmakers Music Academy"
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setActive(label)}
                className={[
                  'relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 rounded-full',
                  active === label
                    ? 'text-[#f4cc00] bg-[#f4cc00]/10 shadow-[0_0_12px_rgba(244,204,0,0.15)]'
                    : 'text-white/70 hover:text-[#f4cc00] hover:bg-white/5',
                ].join(' ')}
              >
                {label}
                {active === label && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-[#f4cc00] shadow-[0_0_8px_rgba(244,204,0,0.6)]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button — Desktop */}
        <a
          href="#contact"
          className="hidden md:inline-flex neon-btn text-xs uppercase tracking-widest"
        >
          Enroll Now
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-white/70 hover:text-[#f4cc00] hover:bg-white/5 transition-all duration-300"
        >
          {menuOpen ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={[
          'md:hidden overflow-hidden transition-all duration-400 ease-in-out',
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0',
        ].join(' ')}
      >
        <div className="bg-black/95 backdrop-blur-xl border-t border-[#f4cc00]/10 px-6 pb-5">
          <ul className="flex flex-col gap-1 pt-3" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => { setActive(label); setMenuOpen(false) }}
                  className={[
                    'block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300',
                    active === label
                      ? 'text-[#f4cc00] bg-[#f4cc00]/10'
                      : 'text-white/70 hover:text-[#f4cc00] hover:bg-white/5',
                  ].join(' ')}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="neon-btn mt-4 w-full justify-center text-xs uppercase tracking-widest"
          >
            Enroll Now
          </a>
        </div>
      </div>
    </header>
  )
}
