import { useState } from 'react'
import { useApp } from '../App'
import type { Page } from '../App'

export default function Footer() {
  const { navigate, dark } = useApp()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
    }
  }

  const bg = dark ? 'bg-[#060C18]' : 'bg-navy'
  const border = 'border-white/8'

  const navLinks: Array<{ label: string; page: Page }> = [
    { label: 'Browse Venues', page: 'venues' },
    { label: 'Venue Detail', page: 'venue-detail' },
    { label: 'Wedding Packages', page: 'venues' },
    { label: 'Contact Us', page: 'contact' },
  ]

  const accountLinks: Array<{ label: string; page: Page }> = [
    { label: 'My Dashboard', page: 'dashboard' },
    { label: 'My Bookings', page: 'dashboard' },
    { label: 'Login', page: 'login' },
    { label: 'Register', page: 'register' },
  ]

  return (
    <footer className={`${bg} text-white`}>
      {/* Newsletter banner */}
      <div
        className="border-b"
        style={{
          borderColor: 'rgba(212,175,55,0.15)',
          background: 'linear-gradient(135deg, rgba(212,175,55,0.08) 0%, transparent 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div>
              <h3
                className="text-2xl md:text-3xl font-bold mb-2"
                style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#D4AF37' }}
              >
                Get Exclusive Wedding Offers
              </h3>
              <p className="text-white/60 text-sm max-w-md">
                Subscribe to receive early access to new venues, seasonal discounts, and curated wedding inspiration.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 min-w-0 md:min-w-[420px]">
              {subscribed ? (
                <div className="flex items-center gap-2 text-success font-medium px-4 py-3 bg-success/10 rounded-2xl border border-success/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  You're subscribed! Thank you.
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 px-4 py-3 rounded-xl bg-white/8 border border-white/15 text-white placeholder:text-white/40 focus:outline-none focus:border-gold focus:bg-white/12 transition-all text-sm"
                    required
                  />
                  <button
                    type="submit"
                    className="btn-gold px-6 py-3 rounded-xl font-semibold text-navy text-sm whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-navy font-bold text-lg"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A, #B8952E)' }}
              >
                V
              </div>
              <span
                className="font-bold text-xl"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                <span style={{ color: '#D4AF37' }}>Vivah</span> Mahal
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              India's most trusted wedding venue platform. Connecting couples with their perfect celebration spaces since 2019.
            </p>
            <div className="flex items-center gap-3">
              {['instagram', 'facebook', 'youtube', 'pinterest'].map((social) => (
                <button
                  key={social}
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-gold/20 hover:text-gold border border-white/10 hover:border-gold/30 flex items-center justify-center transition-all duration-200 text-white/60"
                >
                  <span className="text-xs font-bold uppercase">{social[0].toUpperCase()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm tracking-wide uppercase" style={{ color: '#D4AF37' }}>
              Explore
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-white/50 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide uppercase mb-4" style={{ color: '#D4AF37' }}>
              Account
            </h4>
            <ul className="space-y-2.5">
              {accountLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => navigate(link.page)}
                    className="text-white/50 hover:text-gold text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm tracking-wide uppercase mb-4" style={{ color: '#D4AF37' }}>
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li className="flex items-start gap-2.5">
                <svg className="w-4 h-4 mt-0.5 flex-shrink-0 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>14th Floor, One BKC Tower,<br />Bandra Kurla Complex,<br />Mumbai 400 051</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 flex-shrink-0 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@vivahmahal.in
              </li>
              <li className="flex items-center gap-2.5">
                <svg className="w-4 h-4 flex-shrink-0 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 98765 43210
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/35">
          <p>© 2026 Vivah Mahal. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button className="hover:text-gold transition-colors">Privacy Policy</button>
            <button className="hover:text-gold transition-colors">Terms of Service</button>
            <button className="hover:text-gold transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
