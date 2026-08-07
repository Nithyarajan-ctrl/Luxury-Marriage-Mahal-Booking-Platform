import { useState, useEffect } from 'react'
import { useApp } from '../App'
import type { Page } from '../App'

const Logo = () => (
  <div className="flex items-center gap-2.5">
    <div
      className="w-9 h-9 rounded-xl flex items-center justify-center text-navy font-bold text-lg"
      style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A, #B8952E)' }}
    >
      V
    </div>
    <div>
      <span
        className="font-display font-bold text-xl leading-none"
        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
      >
        <span style={{ color: '#D4AF37' }}>Vivah</span>
        <span className="ml-1">Mahal</span>
      </span>
    </div>
  </div>
)

export default function Navbar() {
  const { navigate, dark, toggleDark, page, isLoggedIn } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [page])

  const isHome = page === 'home'

  const navBg = scrolled || !isHome
    ? dark
      ? 'glass-dark shadow-lg shadow-black/20'
      : 'glass-light shadow-lg shadow-navy/8'
    : 'bg-transparent'

  const textColor = scrolled || !isHome
    ? dark ? 'text-white' : 'text-navy'
    : 'text-white'

  const links: Array<{ label: string; page: Page }> = [
    { label: 'Venues', page: 'venues' },
    { label: 'Contact', page: 'contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${navBg}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button onClick={() => navigate('home')} className="flex-shrink-0">
            <Logo />
          </button>

          {/* Desktop nav links */}
          <div className={`hidden md:flex items-center gap-1 ${textColor}`}>
            {links.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                  page === link.page ? 'text-gold font-semibold' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate('admin')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                page === 'admin' ? 'text-gold font-semibold' : ''
              }`}
            >
              Admin
            </button>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDark}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:bg-white/10 ${textColor}`}
              aria-label="Toggle dark mode"
            >
              {dark ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </button>

            {/* Login */}
            <button
              onClick={() => navigate(isLoggedIn ? 'dashboard' : 'login')}
              className={`hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                scrolled || !isHome
                  ? dark
                    ? 'border-white/15 text-white hover:bg-white/10'
                    : 'border-navy/20 text-navy hover:bg-navy/5'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
            >
              {isLoggedIn ? (
                <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center text-navy text-xs font-bold">
                  P
                </div>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
              {isLoggedIn ? 'My Account' : 'Login'}
            </button>

            {/* CTA */}
            <button
              onClick={() => navigate('venues')}
              className="btn-gold hidden md:flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold text-navy"
            >
              Book Now
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>

            {/* Mobile menu button */}
            <button
              className={`md:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/10 ${textColor}`}
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className={`md:hidden px-4 py-4 border-t animate-fade-in ${
            dark
              ? 'bg-darkcard/95 border-white/10'
              : 'bg-white/95 border-navy/10'
          }`}
          style={{ backdropFilter: 'blur(20px)' }}
        >
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <button
                key={link.page}
                onClick={() => navigate(link.page)}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  dark ? 'hover:bg-white/10 text-white' : 'hover:bg-navy/5 text-navy'
                } ${page === link.page ? 'text-gold' : ''}`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate('admin')}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                dark ? 'hover:bg-white/10 text-white' : 'hover:bg-navy/5 text-navy'
              }`}
            >
              Admin
            </button>
            <div className="border-t my-2" style={{ borderColor: dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)' }} />
            <button
              onClick={() => navigate('login')}
              className={`text-left px-4 py-3 rounded-xl text-sm font-medium ${dark ? 'text-white' : 'text-navy'}`}
            >
              Login
            </button>
            <button
              onClick={() => navigate('venues')}
              className="btn-gold px-4 py-3 rounded-xl text-sm font-semibold text-navy text-left"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
