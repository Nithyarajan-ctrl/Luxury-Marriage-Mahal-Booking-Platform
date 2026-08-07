import { useState } from 'react'
import { useApp } from '../App'
import { venues } from '../data/venues'

function StarRating({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const s = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={s} fill={i <= Math.round(rating) ? '#D4AF37' : 'none'} stroke="#D4AF37" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      ))}
    </div>
  )
}

const reviews = [
  { name: 'Priya S.', date: 'March 2025', rating: 5, text: 'Absolutely breathtaking venue. The service was impeccable and our guests were completely mesmerized. Best decision we ever made.' },
  { name: 'Rohan M.', date: 'February 2025', rating: 5, text: 'Flawless execution from start to finish. The coordination team was professional and responsive. Highly recommend Vivah Mahal.' },
  { name: 'Sneha K.', date: 'January 2025', rating: 4, text: 'Beautiful venue with excellent amenities. Minor parking issue on the day but overall an outstanding experience.' },
]

const CALENDAR_BOOKED = [3, 7, 14, 15, 21, 28]

export default function VenueDetail() {
  const { navigate, dark, selectedVenueId } = useApp()
  const venue = venues.find((v) => v.id === selectedVenueId) ?? venues[0]

  const [currentImg, setCurrentImg] = useState(0)
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [currentMonth] = useState({ name: 'September 2026', days: 30, startDay: 2 })
  const [wishlist, setWishlist] = useState(false)

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const border = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  return (
    <div className="min-h-screen pt-16">
      {/* Image carousel */}
      <div className="relative h-72 md:h-[480px] bg-navy/20 overflow-hidden">
        {venue.images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`${venue.name} ${i + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              i === currentImg ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Navigation arrows */}
        {venue.images.length > 1 && (
          <>
            <button
              onClick={() => setCurrentImg((c) => (c - 1 + venue.images.length) % venue.images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentImg((c) => (c + 1) % venue.images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {venue.images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentImg(i)}
              className={`rounded-full transition-all ${i === currentImg ? 'w-5 h-2 bg-gold' : 'w-2 h-2 bg-white/50'}`}
            />
          ))}
        </div>

        {/* Photo count */}
        <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-black/50 backdrop-blur-sm text-white text-xs font-medium">
          {currentImg + 1}/{venue.images.length} Photos
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setWishlist((w) => !w)}
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center hover:bg-black/60 transition-all"
        >
          <svg
            className="w-5 h-5"
            fill={wishlist ? '#D4AF37' : 'none'}
            stroke={wishlist ? '#D4AF37' : 'white'}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className={`border-b ${border}`} style={{ background: dark ? '#111827' : '#fff' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex gap-2 overflow-x-auto">
          {venue.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrentImg(i)}
              className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                i === currentImg ? 'border-gold' : 'border-transparent'
              }`}
            >
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h1
                    className="text-3xl md:text-4xl font-bold mb-2"
                    style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                  >
                    {venue.name}
                  </h1>
                  <div className={`flex items-center gap-2 text-sm ${textMuted}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {venue.location}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-2 mb-1">
                    <StarRating rating={venue.rating} size="md" />
                    <span className="font-bold text-gold">{venue.rating}</span>
                  </div>
                  <span className={`text-xs ${textMuted}`}>{venue.reviews} reviews</span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap mt-4">
                {venue.tags.map((tag) => (
                  <span key={tag} className="tag-badge">{tag}</span>
                ))}
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    venue.available ? 'bg-success/15 text-success border border-success/20' : 'bg-red-500/15 text-red-400 border border-red-500/20'
                  }`}
                >
                  {venue.available ? '✓ Available' : '✗ Fully Booked'}
                </span>
              </div>
            </div>

            {/* Key stats */}
            <div className={`grid grid-cols-3 gap-4 p-5 rounded-2xl border ${cardBg} ${border}`}>
              {[
                { label: 'Capacity', value: `${venue.capacity.toLocaleString()} guests`, icon: '👥' },
                { label: 'Starting Price', value: `₹${(venue.price / 1000).toFixed(0)}K`, icon: '💰' },
                { label: 'Rating', value: `${venue.rating}/5.0`, icon: '⭐' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div className="font-bold text-sm text-gold">{s.value}</div>
                  <div className={`text-xs ${textMuted}`}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h2 className="font-bold text-lg mb-3" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                About This Venue
              </h2>
              <p className={`text-sm leading-relaxed ${textMuted}`}>{venue.description}</p>
            </div>

            {/* Highlights */}
            <div>
              <h2 className="font-bold text-lg mb-3" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Venue Highlights
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {venue.highlights.map((h) => (
                  <div
                    key={h}
                    className={`flex items-center gap-3 p-3 rounded-xl border ${cardBg} ${border}`}
                  >
                    <div className="w-7 h-7 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="font-bold text-lg mb-3" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Amenities
              </h2>
              <div className="flex flex-wrap gap-2">
                {venue.amenities.map((a) => (
                  <span
                    key={a}
                    className={`px-3 py-1.5 rounded-xl text-sm border ${
                      dark ? 'border-white/10 bg-white/5' : 'border-navy/10 bg-navy/3'
                    }`}
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Calendar */}
            <div>
              <h2 className="font-bold text-lg mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Availability — {currentMonth.name}
              </h2>
              <div className={`p-5 rounded-2xl border ${cardBg} ${border}`}>
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                    <div key={d} className={`text-xs font-semibold ${textMuted} py-1`}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1 text-center">
                  {Array.from({ length: currentMonth.startDay }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: currentMonth.days }).map((_, i) => {
                    const day = i + 1
                    const isBooked = CALENDAR_BOOKED.includes(day)
                    const isSelected = selectedDate === day
                    return (
                      <button
                        key={day}
                        onClick={() => !isBooked && setSelectedDate(day)}
                        className={`calendar-day mx-auto text-sm ${
                          isSelected ? 'selected' : isBooked ? 'booked' : ''
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
                <div className="flex items-center gap-6 mt-4 text-xs">
                  {[
                    { color: 'bg-gold/20 border border-gold/30', label: 'Booked' },
                    { color: 'bg-gold', label: 'Selected' },
                    { color: dark ? 'bg-white/10' : 'bg-navy/8', label: 'Available' },
                  ].map((l) => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <span className={`w-3 h-3 rounded-full ${l.color}`} />
                      <span className={textMuted}>{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="font-bold text-lg mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Guest Reviews
              </h2>
              <div className="space-y-4">
                {reviews.map((r) => (
                  <div
                    key={r.name}
                    className={`p-5 rounded-2xl border ${cardBg} ${border}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm">
                          {r.name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{r.name}</p>
                          <p className={`text-xs ${textMuted}`}>{r.date}</p>
                        </div>
                      </div>
                      <StarRating rating={r.rating} />
                    </div>
                    <p className={`text-sm ${textMuted} leading-relaxed`}>{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: sticky booking card */}
          <div className="lg:col-span-1">
            <div
              className={`sticky top-24 ${cardBg} rounded-3xl border ${border} p-6 shadow-xl`}
            >
              <div className="mb-5">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-3xl font-bold text-gold">₹{(venue.price / 1000).toFixed(0)}K</span>
                  <span className={`text-sm ${textMuted}`}>/ day</span>
                </div>
                <div className="flex items-center gap-2">
                  <StarRating rating={venue.rating} />
                  <span className={`text-xs ${textMuted}`}>{venue.reviews} reviews</span>
                </div>
              </div>

              {/* Date selector */}
              <div className="space-y-3 mb-5">
                <div className={`p-3 rounded-xl border ${dark ? 'border-white/10 bg-white/5' : 'border-navy/12 bg-navy/3'}`}>
                  <label className={`text-xs ${textMuted} block mb-1`}>Wedding Date</label>
                  <p className="text-sm font-medium">
                    {selectedDate ? `${currentMonth.name.split(' ')[0]} ${selectedDate}, 2026` : 'Select a date →'}
                  </p>
                </div>
                <div className={`p-3 rounded-xl border ${dark ? 'border-white/10 bg-white/5' : 'border-navy/12 bg-navy/3'}`}>
                  <label className={`text-xs ${textMuted} block mb-1`}>Venue Capacity</label>
                  <p className="text-sm font-medium">Up to {venue.capacity.toLocaleString()} guests</p>
                </div>
              </div>

              {/* Price breakdown */}
              <div className={`border-t ${border} pt-4 mb-5 space-y-2`}>
                <div className="flex justify-between text-sm">
                  <span className={textMuted}>Venue hire</span>
                  <span>₹{(venue.price / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className={textMuted}>Platform fee (3%)</span>
                  <span>₹{((venue.price * 0.03) / 1000).toFixed(1)}K</span>
                </div>
                <div className={`flex justify-between text-sm font-bold border-t ${border} pt-2 mt-2`}>
                  <span>Total</span>
                  <span className="text-gold">₹{((venue.price * 1.03) / 1000).toFixed(1)}K</span>
                </div>
              </div>

              <button
                onClick={() => navigate('booking', venue.id)}
                className="btn-gold w-full py-3.5 rounded-2xl font-bold text-navy text-sm mb-3"
                disabled={!venue.available}
              >
                {venue.available ? 'Book This Venue →' : 'Not Available'}
              </button>

              <button
                onClick={() => navigate('contact')}
                className={`w-full py-3 rounded-2xl text-sm font-semibold border transition-all ${
                  dark
                    ? 'border-white/15 text-white hover:bg-white/5'
                    : 'border-navy/20 text-navy hover:bg-navy/5'
                }`}
              >
                Enquire Now
              </button>

              <p className={`text-xs ${textMuted} text-center mt-4`}>
                Free cancellation up to 30 days before your event
              </p>

              {/* Trust signals */}
              <div className="mt-5 pt-4 border-t space-y-2" style={{ borderColor: dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)' }}>
                {['✓ Instant confirmation', '✓ Verified venue', '✓ Secure payment'].map((t) => (
                  <p key={t} className={`text-xs ${textMuted}`}>{t}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
