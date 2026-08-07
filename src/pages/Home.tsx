import { useState, useEffect, useRef } from 'react'
import { useApp } from '../App'
import { venues, packages, testimonials, galleryImages } from '../data/venues'

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className="w-3.5 h-3.5"
          fill={i <= Math.round(rating) ? '#D4AF37' : 'none'}
          stroke="#D4AF37"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
          />
        </svg>
      ))}
    </div>
  )
}

function useScrollAnimate() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('in-view')
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    const els = document.querySelectorAll('.section-animate')
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// ── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const { navigate, dark } = useApp()
  const [city, setCity] = useState('Mumbai')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('200')

  const cities = ['Mumbai', 'Delhi', 'Jaipur', 'Hyderabad', 'Goa', 'Udaipur', 'Bangalore', 'Chennai']

  return (
    <section className="relative min-h-screen flex items-end pb-24">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1605374180794-204296e6df5b?w=1920&h=1080&fit=crop&auto=format"
          alt="Luxury wedding venue"
          className="w-full h-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        {/* Gold particles effect */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.08) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(212,175,55,0.06) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        {/* Badge */}
        <div className="mb-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-gold/30 backdrop-blur-sm">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse-gold"></span>
          <span className="text-gold text-xs font-semibold tracking-widest uppercase">India's #1 Wedding Venue Platform</span>
        </div>

        {/* Headline */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-5"
          style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
        >
          Find Your Perfect{' '}
          <span
            className="block"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #F5E18A, #B8952E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Wedding Venue
          </span>
        </h1>
        <p className="text-white/70 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
          Discover 500+ verified marquees, banquet halls, and palace venues across 100 Indian cities.
          Book your dream celebration with confidence.
        </p>

        {/* Search box */}
        <div
          className="rounded-2xl p-2 flex flex-col md:flex-row gap-2 max-w-3xl"
          style={{
            background: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          {/* City */}
          <div className="flex-1 px-4 py-3 rounded-xl bg-white/10 flex items-center gap-3">
            <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent text-white w-full text-sm focus:outline-none cursor-pointer"
              style={{ colorScheme: 'dark' }}
            >
              {cities.map((c) => (
                <option key={c} value={c} style={{ background: '#0F172A' }}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="flex-1 px-4 py-3 rounded-xl bg-white/10 flex items-center gap-3">
            <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="bg-transparent text-white w-full text-sm focus:outline-none"
              style={{ colorScheme: 'dark' }}
              placeholder="Wedding Date"
            />
          </div>

          {/* Guests */}
          <div className="flex-1 px-4 py-3 rounded-xl bg-white/10 flex items-center gap-3">
            <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="bg-transparent text-white w-full text-sm focus:outline-none cursor-pointer"
              style={{ colorScheme: 'dark' }}
            >
              {['50', '100', '200', '500', '1000', '1500', '2000+'].map((g) => (
                <option key={g} value={g} style={{ background: '#0F172A' }}>
                  {g} Guests
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => navigate('venues')}
            className="btn-gold px-6 py-3 rounded-xl font-semibold text-navy text-sm flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search Venues
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap items-center gap-6">
          {[
            { label: '500+ Venues', icon: '🏛️' },
            { label: 'Verified & Trusted', icon: '✓' },
            { label: '4.9★ Rating', icon: '⭐' },
            { label: 'Instant Booking', icon: '⚡' },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-white/70 text-sm">
              <span className="text-gold">{badge.icon}</span>
              {badge.label}
            </div>
          ))}
        </div>
      </div>

      {/* Floating card */}
      <div
        className="absolute right-6 top-1/3 hidden xl:block rounded-2xl p-4 w-52 animate-float"
        style={{
          background: 'rgba(255,255,255,0.1)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(212,175,55,0.25)',
        }}
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-white text-xs font-semibold">Just Booked!</p>
            <p className="text-white/50 text-xs">2 minutes ago</p>
          </div>
        </div>
        <p className="text-white/80 text-xs">Palace de Noor, Udaipur</p>
        <p className="text-gold text-xs font-semibold mt-1">₹5,00,000 · 800 guests</p>
      </div>
    </section>
  )
}

// ── Featured Venues ──────────────────────────────────────────────────────────

function FeaturedVenues() {
  const { navigate, dark } = useApp()

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const cardBorder = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy-soft'

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div className="section-animate">
            <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Featured Venues</p>
            <h2
              className="text-4xl md:text-5xl font-bold leading-tight"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              Handpicked for Your
              <br />
              <span style={{ color: '#D4AF37' }}>Perfect Day</span>
            </h2>
          </div>
          <button
            onClick={() => navigate('venues')}
            className={`section-animate self-start md:self-auto px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:scale-105 ${
              dark ? 'border-gold/30 text-gold hover:bg-gold/10' : 'border-gold text-gold hover:bg-gold/5'
            }`}
          >
            View All Venues →
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {venues.map((venue, i) => (
            <div
              key={venue.id}
              className={`venue-card section-animate section-animate-delay-${Math.min(i + 1, 4)} ${cardBg} rounded-3xl border ${cardBorder} overflow-hidden shadow-sm hover:shadow-2xl ${
                dark ? 'hover:shadow-gold/8' : 'hover:shadow-navy/12'
              }`}
              onClick={() => navigate('venue-detail', venue.id)}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-52">
                <img
                  src={venue.image}
                  alt={venue.name}
                  className="venue-card-img w-full h-full object-cover"
                />
                {/* Tags */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {venue.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="tag-badge text-xs backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                {/* Availability */}
                <div
                  className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold ${
                    venue.available
                      ? 'bg-success/90 text-white'
                      : 'bg-red-500/90 text-white'
                  }`}
                >
                  {venue.available ? 'Available' : 'Booked'}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3
                    className="font-bold text-base leading-tight"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                  >
                    {venue.name}
                  </h3>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <svg className="w-3.5 h-3.5" fill="#D4AF37" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs font-semibold text-gold">{venue.rating}</span>
                    <span className={`text-xs ${textMuted}`}>({venue.reviews})</span>
                  </div>
                </div>

                <div className={`flex items-center gap-1.5 text-sm ${textMuted} mb-4`}>
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {venue.location}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-gold font-bold text-lg">
                      ₹{(venue.price / 1000).toFixed(0)}K
                    </span>
                    <span className={`text-xs ${textMuted} ml-1`}>/ day</span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs ${textMuted}`}>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Up to {venue.capacity.toLocaleString()} guests
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Wedding Packages ─────────────────────────────────────────────────────────

function WeddingPackages() {
  const { navigate, dark } = useApp()
  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  return (
    <section className={`py-20 md:py-28 ${dark ? 'bg-navy/30' : 'bg-navy/3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 section-animate">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Curated Experiences</p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Wedding Packages
          </h2>
          <p className={`mt-4 text-base ${textMuted} max-w-xl mx-auto`}>
            From intimate ceremonies to grand royal celebrations — choose the package that matches your dream wedding vision.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg, i) => (
            <div
              key={pkg.id}
              className={`section-animate section-animate-delay-${i + 1} ${cardBg} rounded-3xl p-6 border relative overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer ${
                pkg.popular
                  ? 'border-gold/40 shadow-lg shadow-gold/10'
                  : dark
                  ? 'border-white/8'
                  : 'border-navy/8'
              }`}
              onClick={() => navigate('venues')}
            >
              {pkg.popular && (
                <div
                  className="absolute top-0 right-0 px-3 py-1 text-xs font-bold text-navy rounded-bl-xl rounded-tr-3xl"
                  style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' }}
                >
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-5"
                style={{ background: `${pkg.gradient}` }}
              >
                {pkg.icon}
              </div>

              <h3
                className="text-xl font-bold mb-1"
                style={{ fontFamily: 'Playfair Display, Georgia, serif', color: pkg.color }}
              >
                {pkg.name}
              </h3>
              <p className={`text-xs ${textMuted} mb-4`}>{pkg.description}</p>

              <div className="mb-5">
                <span className="text-2xl font-bold" style={{ color: '#D4AF37' }}>
                  ₹{(pkg.price / 1000).toFixed(0)}K
                </span>
                <span className={`text-xs ${textMuted} ml-1`}>onwards</span>
              </div>

              <ul className="space-y-2.5 mb-6">
                {pkg.features.slice(0, 5).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs">
                    <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={textMuted}>{f}</span>
                  </li>
                ))}
                {pkg.features.length > 5 && (
                  <li className="text-xs text-gold pl-5">+{pkg.features.length - 5} more</li>
                )}
              </ul>

              <button
                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  pkg.popular
                    ? 'btn-gold text-navy'
                    : dark
                    ? 'bg-white/8 text-white hover:bg-white/15 border border-white/10'
                    : 'bg-navy/5 text-navy hover:bg-navy/10 border border-navy/10'
                }`}
              >
                Select Package
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Why Choose Us ────────────────────────────────────────────────────────────

function WhyChooseUs() {
  const { dark } = useApp()
  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Verified Venues",
      desc: "Every venue is personally inspected, verified, and certified by our quality team before listing. Zero surprises.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Secure Payments",
      desc: "Bank-grade 256-bit SSL encryption. Pay via UPI, Net Banking, or Cards with full refund protection.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      ),
      title: "24/7 Support",
      desc: "Dedicated wedding concierge available round the clock. We are with you from search to celebration.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Instant Booking",
      desc: "Confirm your venue in under 5 minutes. Real-time availability, instant confirmation, and digital contracts.",
    },
  ]

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 section-animate">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Why Vivah Mahal</p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Crafted for Your
            <br />
            <span style={{ color: '#D4AF37' }}>Peace of Mind</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`section-animate section-animate-delay-${i + 1} ${cardBg} rounded-3xl p-6 border ${
                dark ? 'border-white/8 hover:border-gold/25' : 'border-navy/8 hover:border-gold/35'
              } transition-all duration-300 hover:-translate-y-1 group`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 text-gold transition-all duration-300 group-hover:scale-110"
                style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
              >
                {f.icon}
              </div>
              <h3
                className="font-bold text-base mb-2"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                {f.title}
              </h3>
              <p className={`text-sm ${textMuted} leading-relaxed`}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Statistics ───────────────────────────────────────────────────────────────

function Statistics() {
  const { dark } = useApp()

  const stats = [
    { value: '500+', label: 'Verified Venues', icon: '🏛️' },
    { value: '20K+', label: 'Happy Couples', icon: '💑' },
    { value: '4.9★', label: 'Average Rating', icon: '⭐' },
    { value: '100+', label: 'Cities Covered', icon: '🗺️' },
  ]

  return (
    <section
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background: dark
          ? 'linear-gradient(135deg, #0A0F1A 0%, #111827 50%, #0A0F1A 100%)'
          : 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
      }}
    >
      {/* Gold accent */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`text-center section-animate section-animate-delay-${i + 1}`}
            >
              <div className="text-4xl mb-3">{s.icon}</div>
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{
                  fontFamily: 'Playfair Display, Georgia, serif',
                  background: 'linear-gradient(135deg, #D4AF37, #F5E18A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {s.value}
              </div>
              <p className="text-white/55 text-sm font-medium">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ─────────────────────────────────────────────────────────────

function Testimonials() {
  const { dark } = useApp()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  return (
    <section className={`py-20 md:py-28 ${dark ? 'bg-navy/20' : 'bg-gold/3'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 section-animate">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Love Stories</p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Couples Who Said
            <span style={{ color: '#D4AF37' }}> "Yes" With Us</span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <div
              className={`${cardBg} rounded-3xl p-8 md:p-12 border ${
                dark ? 'border-white/8' : 'border-navy/8'
              } shadow-xl section-animate`}
            >
              {/* Quote mark */}
              <div
                className="text-7xl font-serif leading-none mb-4 -mt-2 -ml-1"
                style={{ color: 'rgba(212,175,55,0.25)', fontFamily: 'Georgia, serif' }}
              >
                "
              </div>

              <p className={`text-lg md:text-xl leading-relaxed ${dark ? 'text-white/80' : 'text-navy/80'} mb-8 italic`}
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                {testimonials[current].text}
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-gold/30"
                  />
                  <div>
                    <p className="font-semibold text-sm">{testimonials[current].name}</p>
                    <p className={`text-xs ${textMuted}`}>
                      {testimonials[current].location} · {testimonials[current].date}
                    </p>
                    <p className="text-xs text-gold mt-0.5">{testimonials[current].venue}</p>
                  </div>
                </div>
                <StarRating rating={testimonials[current].rating} />
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current ? 'w-6 h-2 bg-gold' : 'w-2 h-2 bg-gold/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Gallery ──────────────────────────────────────────────────────────────────

function Gallery() {
  const { dark } = useApp()
  const [lightbox, setLightbox] = useState<string | null>(null)

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14 section-animate">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Our Gallery</p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Moments of Pure
            <span style={{ color: '#D4AF37' }}> Elegance</span>
          </h2>
        </div>

        <div className="gallery-grid section-animate">
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="gallery-item"
              onClick={() => setLightbox(img.url)}
            >
              <img
                src={img.url}
                alt={img.alt}
                style={{
                  height: img.height === 'tall' ? '320px' : img.height === 'short' ? '200px' : '260px',
                  objectFit: 'cover',
                }}
              />
              <div className="overlay">
                <div className="flex items-center gap-2 text-white text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                  View
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all"
            onClick={() => setLightbox(null)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={lightbox.replace('w=600', 'w=1200')}
            alt="Gallery view"
            className="max-w-4xl max-h-[85vh] object-contain rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

// ── Booking Process ──────────────────────────────────────────────────────────

function BookingProcess() {
  const { navigate, dark } = useApp()
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  const steps = [
    {
      num: '01',
      title: 'Search',
      desc: 'Filter by city, date, capacity, and budget to find your ideal venue.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
    },
    {
      num: '02',
      title: 'Select',
      desc: 'Tour venues virtually, compare packages, and choose your favourite.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
    },
    {
      num: '03',
      title: 'Pay',
      desc: 'Secure payment with multiple options. Instant confirmation sent to your email.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      num: '04',
      title: 'Celebrate',
      desc: 'Arrive on your big day and let our partners create magic for you.',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
  ]

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 section-animate">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">How It Works</p>
          <h2
            className="text-4xl md:text-5xl font-bold"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Book in Four
            <span style={{ color: '#D4AF37' }}> Simple Steps</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div
            className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, #D4AF37, transparent)' }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div
                key={step.num}
                className={`section-animate section-animate-delay-${i + 1} text-center relative`}
              >
                {/* Number circle */}
                <div className="relative inline-flex mb-5">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-navy font-bold text-xl"
                    style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A, #B8952E)' }}
                  >
                    {step.icon}
                  </div>
                  <span
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-navy"
                    style={{ background: '#D4AF37' }}
                  >
                    {i + 1}
                  </span>
                </div>

                <h3
                  className="font-bold text-lg mb-2"
                  style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                >
                  {step.title}
                </h3>
                <p className={`text-sm ${textMuted} leading-relaxed`}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14 section-animate">
          <button
            onClick={() => navigate('venues')}
            className="btn-gold px-8 py-4 rounded-2xl font-semibold text-navy text-base inline-flex items-center gap-3"
          >
            Start Your Search
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

// ── Main Home ────────────────────────────────────────────────────────────────

export default function Home() {
  useScrollAnimate()

  return (
    <>
      <Hero />
      <FeaturedVenues />
      <WeddingPackages />
      <WhyChooseUs />
      <Statistics />
      <Testimonials />
      <Gallery />
      <BookingProcess />
    </>
  )
}
