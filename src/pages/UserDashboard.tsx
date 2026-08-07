import { useState } from 'react'
import { useApp } from '../App'
import { venues } from '../data/venues'

const bookings = [
  {
    id: 'VIM-A3F8K2',
    venue: 'The Grand Maharaja Palace',
    location: 'Mumbai',
    date: 'Sep 15, 2026',
    guests: 800,
    package: 'Diamond',
    amount: 500000,
    status: 'confirmed',
    image: 'https://images.unsplash.com/photo-1747041807225-722af454c719?w=200&h=120&fit=crop&auto=format',
  },
  {
    id: 'VIM-B7X1P9',
    venue: 'Shagun Gardens & Lawns',
    location: 'Delhi',
    date: 'Oct 22, 2026',
    guests: 400,
    package: 'Gold',
    amount: 300000,
    status: 'pending',
    image: 'https://images.unsplash.com/photo-1761472606347-bfebc5a3e546?w=200&h=120&fit=crop&auto=format',
  },
  {
    id: 'VIM-C2M5N8',
    venue: 'Palace de Noor, Udaipur',
    location: 'Udaipur',
    date: 'Dec 4, 2025',
    guests: 1200,
    package: 'Platinum',
    amount: 900000,
    status: 'completed',
    image: 'https://images.unsplash.com/photo-1630587148265-761cbd139043?w=200&h=120&fit=crop&auto=format',
  },
]

const wishlistVenues = venues.slice(2, 5)

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  confirmed: { label: 'Confirmed', color: 'text-success', bg: 'bg-success/12 border-success/20' },
  pending: { label: 'Pending', color: 'text-yellow-500', bg: 'bg-yellow-500/12 border-yellow-500/20' },
  completed: { label: 'Completed', color: 'text-navy-soft', bg: 'bg-navy/8 border-navy/15' },
}

export default function UserDashboard() {
  const { navigate, dark } = useApp()
  const [activeTab, setActiveTab] = useState<'bookings' | 'history' | 'wishlist' | 'rewards'>('bookings')

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const border = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  const stats = [
    { label: 'Total Bookings', value: '3', icon: '📋', color: '#D4AF37' },
    { label: 'Total Spent', value: '₹17L', icon: '💰', color: '#10B981' },
    { label: 'Reward Points', value: '4,200', icon: '⭐', color: '#7C3AED' },
    { label: 'Venues Saved', value: '8', icon: '❤️', color: '#EF4444' },
  ]

  const tabs: Array<{ id: typeof activeTab; label: string }> = [
    { id: 'bookings', label: 'Upcoming' },
    { id: 'history', label: 'History' },
    { id: 'wishlist', label: 'Wishlist' },
    { id: 'rewards', label: 'Rewards' },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Header */}
      <div
        className="py-10 px-4"
        style={{
          background: dark
            ? 'linear-gradient(135deg, #0A0F1A, #111827)'
            : 'linear-gradient(135deg, #0F172A, #1E293B)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold text-navy"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' }}
            >
              P
            </div>
            <div>
              <h1
                className="text-2xl font-bold text-white"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                Welcome back, Priya!
              </h1>
              <p className="text-white/50 text-sm">priya.sharma@gmail.com · Member since Jan 2025</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="stat-card p-4 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-2xl font-bold text-white mb-0.5" style={{ color: s.color }}>{s.value}</div>
                <div className="text-white/45 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Tabs */}
        <div className={`flex gap-1 p-1 rounded-2xl border mb-8 w-fit ${cardBg} ${border}`}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.id
                  ? 'text-navy shadow-sm'
                  : dark
                  ? 'text-white/50 hover:text-white/80'
                  : 'text-navy/50 hover:text-navy/80'
              }`}
              style={activeTab === tab.id ? { background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Upcoming bookings */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.filter((b) => b.status !== 'completed').map((booking) => {
              const status = statusConfig[booking.status]
              return (
                <div key={booking.id} className={`${cardBg} rounded-3xl border ${border} p-5 flex flex-col sm:flex-row gap-4`}>
                  <img
                    src={booking.image}
                    alt={booking.venue}
                    className="w-full sm:w-28 h-24 sm:h-20 object-cover rounded-2xl bg-navy/10 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-bold text-sm" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                          {booking.venue}
                        </h3>
                        <p className={`text-xs ${textMuted}`}>{booking.location} · {booking.date}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${status.color} ${status.bg}`}>
                        {status.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs mb-3">
                      <span className={textMuted}>👥 {booking.guests} guests</span>
                      <span className={textMuted}>📦 {booking.package} Package</span>
                      <span className="text-gold font-semibold">₹{(booking.amount / 1000).toFixed(0)}K</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs ${textMuted}`}>Ref: {booking.id}</span>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    <button className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${dark ? 'border-white/15 text-white hover:bg-white/8' : 'border-navy/20 text-navy hover:bg-navy/5'}`}>
                      View Invoice
                    </button>
                    <button className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/15 transition-all">
                      Cancel
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* History */}
        {activeTab === 'history' && (
          <div className="space-y-4">
            {bookings.filter((b) => b.status === 'completed').map((booking) => {
              const status = statusConfig[booking.status]
              return (
                <div key={booking.id} className={`${cardBg} rounded-3xl border ${border} p-5 flex flex-col sm:flex-row gap-4 opacity-75`}>
                  <img
                    src={booking.image}
                    alt={booking.venue}
                    className="w-full sm:w-28 h-24 sm:h-20 object-cover rounded-2xl bg-navy/10 flex-shrink-0 grayscale"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-bold text-sm" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                          {booking.venue}
                        </h3>
                        <p className={`text-xs ${textMuted}`}>{booking.location} · {booking.date}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${status.color} ${status.bg}`}>
                        {status.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs">
                      <span className={textMuted}>👥 {booking.guests} guests</span>
                      <span className={textMuted}>📦 {booking.package} Package</span>
                      <span className="text-gold font-semibold">₹{(booking.amount / 1000).toFixed(0)}K</span>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    <button className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${dark ? 'border-white/15 text-white hover:bg-white/8' : 'border-navy/20 text-navy hover:bg-navy/5'}`}>
                      Download Invoice
                    </button>
                    <button className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold text-navy">
                      Book Again
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Wishlist */}
        {activeTab === 'wishlist' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wishlistVenues.map((v) => (
              <div
                key={v.id}
                className={`venue-card ${cardBg} rounded-3xl border ${border} overflow-hidden cursor-pointer`}
                onClick={() => navigate('venue-detail', v.id)}
              >
                <div className="relative overflow-hidden h-44">
                  <img src={v.image} alt={v.name} className="venue-card-img w-full h-full object-cover bg-navy/10" />
                  <button
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-4 h-4 text-gold" fill="#D4AF37" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm mb-1" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>{v.name}</h3>
                  <p className={`text-xs ${textMuted} mb-2`}>{v.location}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold font-bold text-sm">₹{(v.price / 1000).toFixed(0)}K</span>
                    <span className={`text-xs ${textMuted}`}>👥 {v.capacity.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Rewards */}
        {activeTab === 'rewards' && (
          <div className="space-y-6">
            <div
              className="rounded-3xl p-6 text-white relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)' }}
            >
              <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 80% 50%, rgba(212,175,55,0.12), transparent 60%)' }} />
              <div className="relative">
                <p className="text-gold text-sm font-semibold mb-1">Vivah Rewards</p>
                <h2 className="text-4xl font-bold text-gold mb-1" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>4,200</h2>
                <p className="text-white/50 text-sm">points available · Valued at ₹4,200</p>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-white/40 mb-1">
                    <span>Gold Member</span>
                    <span>Platinum at 10,000 pts</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <div className="h-full rounded-full w-[42%]" style={{ background: 'linear-gradient(90deg, #D4AF37, #F5E18A)' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className={`${cardBg} rounded-3xl border ${border} p-5`}>
              <h3 className="font-bold text-sm mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Reward History</h3>
              {[
                { label: 'Booking bonus — Palace de Noor', pts: '+900', date: 'Dec 4, 2025' },
                { label: 'Referral bonus — Invited Meena S.', pts: '+500', date: 'Nov 10, 2025' },
                { label: 'Review submitted — Maharaja Palace', pts: '+50', date: 'Oct 2, 2025' },
                { label: 'Redeemed — ₹2,000 discount', pts: '-200', date: 'Sep 15, 2025' },
              ].map((item) => (
                <div key={item.label} className={`flex items-center justify-between py-3 border-b last:border-b-0 ${border}`}>
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className={`text-xs ${textMuted}`}>{item.date}</p>
                  </div>
                  <span className={`font-bold text-sm ${item.pts.startsWith('+') ? 'text-success' : 'text-red-400'}`}>
                    {item.pts} pts
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
