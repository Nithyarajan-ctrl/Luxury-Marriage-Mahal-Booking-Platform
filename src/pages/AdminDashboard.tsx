import { useState } from 'react'
import { useApp } from '../App'

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const revenueData = [420, 580, 720, 650, 890, 1100, 980, 1240, 1050, 870, 1320, 1450]
const bookingsData = [18, 24, 31, 27, 38, 45, 41, 52, 44, 37, 55, 61]
const maxRevenue = Math.max(...revenueData)

const recentBookings = [
  { id: 'VIM-A3F8K2', customer: 'Priya Sharma', venue: 'Grand Maharaja Palace', date: 'Sep 15', amount: 500000, status: 'confirmed' },
  { id: 'VIM-B7X1P9', customer: 'Rohan Mehta', venue: 'Shagun Gardens', date: 'Oct 22', amount: 300000, status: 'pending' },
  { id: 'VIM-C2M5N8', customer: 'Ananya Gupta', venue: 'Palace de Noor', date: 'Nov 08', amount: 900000, status: 'confirmed' },
  { id: 'VIM-D9L3R1', customer: 'Vikram Patel', venue: 'Celestial Terrace', date: 'Dec 01', amount: 650000, status: 'review' },
  { id: 'VIM-E5K7Y4', customer: 'Meera Nair', venue: 'Royal Heritage Haveli', date: 'Dec 14', amount: 380000, status: 'confirmed' },
]

const statusColors: Record<string, string> = {
  confirmed: 'text-success bg-success/12 border-success/20',
  pending: 'text-yellow-500 bg-yellow-500/12 border-yellow-500/20',
  review: 'text-blue-400 bg-blue-400/12 border-blue-400/20',
  cancelled: 'text-red-400 bg-red-400/12 border-red-400/20',
}

function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data)
  return (
    <div className="flex items-end gap-1 h-12">
      {data.map((val, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all duration-300 hover:opacity-80"
          style={{
            height: `${(val / max) * 100}%`,
            background: color,
            minHeight: '2px',
          }}
        />
      ))}
    </div>
  )
}

export default function AdminDashboard() {
  const { dark, navigate } = useApp()
  const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'venues' | 'customers'>('overview')

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const border = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'

  const kpis = [
    { label: 'Monthly Revenue', value: '₹14.5L', change: '+18%', icon: '💰', color: '#D4AF37' },
    { label: 'Total Bookings', value: '473', change: '+12%', icon: '📋', color: '#10B981' },
    { label: 'Active Venues', value: '6', change: '+1', icon: '🏛️', color: '#7C3AED' },
    { label: 'New Customers', value: '89', change: '+24%', icon: '👥', color: '#3B82F6' },
  ]

  const tabs: Array<{ id: typeof activeTab; label: string }> = [
    { id: 'overview', label: 'Overview' },
    { id: 'bookings', label: 'Bookings' },
    { id: 'venues', label: 'Venues' },
    { id: 'customers', label: 'Customers' },
  ]

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Header */}
      <div
        className="py-8 px-4"
        style={{
          background: dark ? 'linear-gradient(135deg, #0A0F1A, #111827)' : 'linear-gradient(135deg, #0F172A, #1E293B)',
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gold text-xs font-semibold tracking-widest uppercase mb-1">Admin Panel</p>
              <h1
                className="text-2xl md:text-3xl font-bold text-white"
                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
              >
                Vivah Mahal Dashboard
              </h1>
            </div>
            <button
              className="btn-gold px-4 py-2 rounded-xl text-sm font-semibold text-navy hidden md:flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Venue
            </button>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {kpis.map((k) => (
              <div
                key={k.label}
                className="stat-card p-4 rounded-2xl"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl">{k.icon}</span>
                  <span className="text-xs font-semibold text-success bg-success/15 px-2 py-0.5 rounded-full">
                    {k.change}
                  </span>
                </div>
                <div className="text-xl font-bold text-white mb-0.5" style={{ color: k.color }}>
                  {k.value}
                </div>
                <div className="text-white/40 text-xs">{k.label}</div>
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
                  : dark ? 'text-white/50 hover:text-white/80' : 'text-navy/50 hover:text-navy/80'
              }`}
              style={activeTab === tab.id ? { background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Charts row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Revenue chart */}
              <div className={`${cardBg} rounded-3xl border ${border} p-6`}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-base" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Monthly Revenue (₹K)
                  </h3>
                  <span className="text-gold text-sm font-semibold">2026</span>
                </div>
                {/* SVG bar chart */}
                <div className="h-40 flex items-end gap-1.5">
                  {revenueData.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md transition-all duration-500 hover:opacity-75 cursor-pointer"
                        style={{
                          height: `${(val / maxRevenue) * 140}px`,
                          background: `linear-gradient(to top, #B8952E, #D4AF37, #F5E18A)`,
                          minHeight: '4px',
                        }}
                        title={`₹${val}K`}
                      />
                      <span className={`text-xs ${textMuted}`}>{months[i].slice(0, 1)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bookings chart */}
              <div className={`${cardBg} rounded-3xl border ${border} p-6`}>
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-bold text-base" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    Monthly Bookings
                  </h3>
                  <span className="text-success text-sm font-semibold">2026</span>
                </div>
                <div className="h-40 flex items-end gap-1.5">
                  {bookingsData.map((val, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md transition-all duration-500 hover:opacity-75 cursor-pointer"
                        style={{
                          height: `${(val / Math.max(...bookingsData)) * 140}px`,
                          background: `linear-gradient(to top, #059669, #10B981, #34D399)`,
                          minHeight: '4px',
                        }}
                        title={`${val} bookings`}
                      />
                      <span className={`text-xs ${textMuted}`}>{months[i].slice(0, 1)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Revenue by package donut summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${cardBg} rounded-3xl border ${border} p-6`}>
                <h3 className="font-bold text-sm mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Revenue by Package</h3>
                {[
                  { label: 'Platinum', pct: 42, color: '#E5E4E2' },
                  { label: 'Diamond', pct: 30, color: '#7DD3FC' },
                  { label: 'Gold', pct: 20, color: '#D4AF37' },
                  { label: 'Silver', pct: 8, color: '#C0C0C0' },
                ].map((item) => (
                  <div key={item.label} className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className={textMuted}>{item.label}</span>
                      <span className="font-semibold">{item.pct}%</span>
                    </div>
                    <div className={`h-1.5 rounded-full ${dark ? 'bg-white/10' : 'bg-navy/8'}`}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.pct}%`, background: item.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className={`${cardBg} rounded-3xl border ${border} p-6`}>
                <h3 className="font-bold text-sm mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Top Cities</h3>
                {[
                  { city: 'Mumbai', count: 128 },
                  { city: 'Delhi', count: 97 },
                  { city: 'Udaipur', count: 74 },
                  { city: 'Jaipur', count: 62 },
                  { city: 'Goa', count: 45 },
                ].map((item) => (
                  <div key={item.city} className="flex items-center justify-between py-2 border-b last:border-b-0" style={{ borderColor: dark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.05)' }}>
                    <span className="text-sm">{item.city}</span>
                    <div className="flex items-center gap-3">
                      <div className={`h-1.5 rounded-full w-16 ${dark ? 'bg-white/10' : 'bg-navy/8'}`}>
                        <div className="h-full rounded-full bg-gold" style={{ width: `${(item.count / 128) * 100}%` }} />
                      </div>
                      <span className={`text-xs ${textMuted} w-6 text-right`}>{item.count}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`${cardBg} rounded-3xl border ${border} p-6`}>
                <h3 className="font-bold text-sm mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Quick Stats</h3>
                {[
                  { label: 'Avg booking value', value: '₹3.7L' },
                  { label: 'Conversion rate', value: '12.4%' },
                  { label: 'Customer satisfaction', value: '4.9/5' },
                  { label: 'Repeat bookings', value: '34%' },
                  { label: 'Avg lead time', value: '4.2 months' },
                ].map((item) => (
                  <div key={item.label} className={`flex justify-between py-2.5 border-b last:border-b-0 text-sm`} style={{ borderColor: dark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.05)' }}>
                    <span className={textMuted}>{item.label}</span>
                    <span className="font-bold text-gold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bookings */}
        {activeTab === 'bookings' && (
          <div className={`${cardBg} rounded-3xl border ${border} overflow-hidden`}>
            <div className="p-5 flex items-center justify-between border-b" style={{ borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }}>
              <h3 className="font-bold text-base" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Recent Bookings</h3>
              <button className={`text-xs ${textMuted} hover:text-gold transition-colors`}>Export CSV</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: dark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(15,23,42,0.06)' }}>
                    {['Booking ID', 'Customer', 'Venue', 'Date', 'Amount', 'Status', 'Actions'].map((h) => (
                      <th key={h} className={`px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide ${textMuted}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className={`transition-colors ${dark ? 'hover:bg-white/3' : 'hover:bg-navy/2'}`}
                      style={{ borderBottom: dark ? '1px solid rgba(255,255,255,0.04)' : '1px solid rgba(15,23,42,0.04)' }}
                    >
                      <td className="px-5 py-4 text-xs font-mono text-gold">{booking.id}</td>
                      <td className="px-5 py-4 text-sm font-medium">{booking.customer}</td>
                      <td className="px-5 py-4 text-sm">{booking.venue}</td>
                      <td className={`px-5 py-4 text-sm ${textMuted}`}>{booking.date}</td>
                      <td className="px-5 py-4 text-sm font-semibold">₹{(booking.amount / 1000).toFixed(0)}K</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${statusColors[booking.status] ?? ''}`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button className={`text-xs hover:text-gold transition-colors ${textMuted}`}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Venues management */}
        {activeTab === 'venues' && (
          <div className={`${cardBg} rounded-3xl border ${border} overflow-hidden`}>
            <div className="p-5 border-b flex justify-between items-center" style={{ borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }}>
              <h3 className="font-bold text-base" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Venue Management</h3>
              <button className="btn-gold px-4 py-2 rounded-xl text-xs font-semibold text-navy">+ Add Venue</button>
            </div>
            {[
              { name: 'The Grand Maharaja Palace', city: 'Mumbai', status: 'Active', bookings: 47, revenue: '₹11.8L' },
              { name: 'Shagun Gardens & Lawns', city: 'Delhi', status: 'Active', bookings: 34, revenue: '₹6.1L' },
              { name: 'Royal Heritage Haveli', city: 'Jaipur', status: 'Active', bookings: 28, revenue: '₹5.6L' },
              { name: 'The Golden Orchid Banquet', city: 'Hyderabad', status: 'Active', bookings: 61, revenue: '₹9.2L' },
              { name: 'Celestial Terrace Resort', city: 'Goa', status: 'Booked Out', bookings: 12, revenue: '₹3.6L' },
              { name: 'Palace de Noor', city: 'Udaipur', status: 'Active', bookings: 8, revenue: '₹4.0L' },
            ].map((v) => (
              <div
                key={v.name}
                className={`flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b last:border-b-0 transition-colors ${dark ? 'border-white/4 hover:bg-white/3' : 'border-navy/4 hover:bg-navy/2'}`}
              >
                <div>
                  <p className="font-semibold text-sm">{v.name}</p>
                  <p className={`text-xs ${textMuted}`}>{v.city}</p>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className={`text-xs ${textMuted}`}>Bookings</p>
                    <p className="font-bold">{v.bookings}</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-xs ${textMuted}`}>Revenue</p>
                    <p className="font-bold text-gold">{v.revenue}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${v.status === 'Active' ? 'text-success bg-success/12 border-success/20' : 'text-yellow-500 bg-yellow-500/12 border-yellow-500/20'}`}>
                    {v.status}
                  </span>
                  <div className="flex gap-2">
                    <button className={`text-xs hover:text-gold transition-colors ${textMuted}`}>Edit</button>
                    <button className="text-xs text-red-400 hover:text-red-300 transition-colors">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Customers */}
        {activeTab === 'customers' && (
          <div className={`${cardBg} rounded-3xl border ${border} overflow-hidden`}>
            <div className="p-5 border-b" style={{ borderColor: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }}>
              <h3 className="font-bold text-base" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Customer Management</h3>
            </div>
            {[
              { name: 'Priya Sharma', email: 'priya@gmail.com', bookings: 3, spent: '₹17L', joined: 'Jan 2025', tier: 'Gold' },
              { name: 'Rohan Mehta', email: 'rohan@gmail.com', bookings: 1, spent: '₹3L', joined: 'Mar 2025', tier: 'Silver' },
              { name: 'Ananya Gupta', email: 'ananya@gmail.com', bookings: 2, spent: '₹12L', joined: 'Oct 2024', tier: 'Gold' },
              { name: 'Vikram Patel', email: 'vikram@gmail.com', bookings: 1, spent: '₹6.5L', joined: 'May 2025', tier: 'Silver' },
              { name: 'Kavya Nair', email: 'kavya@gmail.com', bookings: 4, spent: '₹22L', joined: 'Aug 2024', tier: 'Platinum' },
            ].map((c) => (
              <div
                key={c.email}
                className={`flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b last:border-b-0 ${dark ? 'border-white/4' : 'border-navy/4'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center text-gold font-bold text-sm flex-shrink-0">
                    {c.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{c.name}</p>
                    <p className={`text-xs ${textMuted}`}>{c.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-sm flex-wrap">
                  <div className="text-center">
                    <p className={`text-xs ${textMuted}`}>Bookings</p>
                    <p className="font-bold">{c.bookings}</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-xs ${textMuted}`}>Total Spent</p>
                    <p className="font-bold text-gold">{c.spent}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    c.tier === 'Platinum' ? 'bg-purple-500/15 text-purple-400 border border-purple-500/20' :
                    c.tier === 'Gold' ? 'bg-gold/15 text-gold border border-gold/25' :
                    'bg-white/10 text-white/60 border border-white/15'
                  }`}>
                    {c.tier}
                  </span>
                  <span className={`text-xs ${textMuted}`}>Since {c.joined}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
