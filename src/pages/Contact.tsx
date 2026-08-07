import { useState } from 'react'
import { useApp } from '../App'

export default function Contact() {
  const { dark } = useApp()
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const border = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'
  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all input-gold ${
    dark
      ? 'bg-navy/40 border-white/10 text-white placeholder:text-white/30'
      : 'bg-white border-navy/15 text-navy placeholder:text-navy/35'
  }`

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setSent(true)
      setLoading(false)
    }, 1200)
  }

  const infos = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'Phone',
      value: '+91 98765 43210',
      sub: 'Mon–Sat, 9AM–7PM IST',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      value: 'hello@vivahmahal.in',
      sub: 'We reply within 2 hours',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'Office',
      value: '14th Floor, One BKC Tower',
      sub: 'Bandra Kurla Complex, Mumbai 400 051',
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      label: 'Live Chat',
      value: 'Chat with us now',
      sub: 'Available 24/7',
    },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Header */}
      <div
        className="py-14 px-4 text-center relative overflow-hidden"
        style={{
          background: dark
            ? 'linear-gradient(135deg, #0A0F1A, #111827)'
            : 'linear-gradient(135deg, #0F172A, #1E293B)',
        }}
      >
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.1), transparent 60%)' }} />
        <div className="relative">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Get In Touch</p>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            We Would Love to
            <br />
            <span style={{ color: '#D4AF37' }}>Hear From You</span>
          </h1>
          <p className="text-white/55 max-w-lg mx-auto text-sm">
            Whether you have a question, need a custom quote, or want to list your venue — our team is here to help you every step of the way.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info cards */}
          <div className="space-y-4">
            {infos.map((info) => (
              <div
                key={info.label}
                className={`${cardBg} rounded-2xl border ${border} p-5 flex items-start gap-4 transition-all hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-gold"
                  style={{ background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)' }}
                >
                  {info.icon}
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-wide ${textMuted} mb-0.5`}>{info.label}</p>
                  <p className="text-sm font-semibold">{info.value}</p>
                  <p className={`text-xs ${textMuted}`}>{info.sub}</p>
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div
              className={`${cardBg} rounded-2xl border ${border} overflow-hidden h-48 relative`}
            >
              <div
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{
                  background: dark
                    ? 'linear-gradient(135deg, #111827, #1E293B)'
                    : 'linear-gradient(135deg, #EFF6FF, #F8FAFC)',
                }}
              >
                <svg className="w-10 h-10 text-gold mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className={`text-sm ${textMuted}`}>One BKC Tower, Mumbai</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gold mt-1 hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className={`lg:col-span-2 ${cardBg} rounded-3xl border ${border} p-7 shadow-xl`}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5 animate-pulse-gold"
                  style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' }}
                >
                  <svg className="w-8 h-8 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#D4AF37' }}
                >
                  Message Sent!
                </h2>
                <p className={`text-sm ${textMuted} max-w-sm`}>
                  Thank you for reaching out. Our wedding concierge team will get back to you within 2 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-gold text-sm hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                >
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Your Name *</label>
                      <input
                        type="text"
                        placeholder="Priya Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className={inputCls}
                        required
                      />
                    </div>
                    <div>
                      <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Email Address *</label>
                      <input
                        type="email"
                        placeholder="priya@gmail.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputCls}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Subject *</label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className={inputCls}
                        required
                      >
                        <option value="">Select a subject</option>
                        <option>Venue Enquiry</option>
                        <option>Booking Assistance</option>
                        <option>Package Customization</option>
                        <option>List My Venue</option>
                        <option>Cancellation & Refund</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Your Message *</label>
                    <textarea
                      placeholder="Tell us about your dream wedding, the venue you have in mind, expected guest count, and any specific requirements…"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className={`${inputCls} resize-none`}
                      rows={5}
                      required
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                    <p className={`text-xs ${textMuted}`}>
                      ⚡ Average response time: 2 hours
                    </p>
                    <button
                      type="submit"
                      className="btn-gold px-7 py-3 rounded-2xl font-bold text-navy text-sm flex items-center gap-2 whitespace-nowrap"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        {/* FAQ strip */}
        <div className={`mt-12 ${cardBg} rounded-3xl border ${border} p-7`}>
          <h3
            className="text-xl font-bold mb-6 text-center"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Frequently Asked Questions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { q: 'How do I book a venue on Vivah Mahal?', a: 'Browse venues, select your preferred date, choose a package, and pay securely. Confirmation is instant.' },
              { q: 'What is the cancellation policy?', a: 'Free cancellation up to 30 days before the event. Partial refund (50%) for 15–30 days. No refund within 15 days.' },
              { q: 'Can I visit the venue before booking?', a: 'Absolutely! Use our 360° virtual tour or schedule a site visit directly through the venue detail page.' },
              { q: 'Are the prices listed final or negotiable?', a: 'Listed prices are base prices. Contact our concierge for customised packages and bulk event discounts.' },
            ].map((faq) => (
              <div key={faq.q} className={`p-4 rounded-2xl border ${border} ${dark ? 'bg-white/3' : 'bg-navy/2'}`}>
                <p className="font-semibold text-sm mb-2">{faq.q}</p>
                <p className={`text-xs ${textMuted} leading-relaxed`}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
