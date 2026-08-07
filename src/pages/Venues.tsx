import { useState } from 'react'
import { useApp } from '../App'
import { venues } from '../data/venues'

const cities = ['All Cities', 'Mumbai', 'Delhi', 'Jaipur', 'Hyderabad', 'Goa', 'Udaipur']
const capacities = ['Any Capacity', 'Up to 200', '200–500', '500–1000', '1000+']
const sortOptions = ['Recommended', 'Price: Low to High', 'Price: High to Low', 'Rating']

export default function Venues() {
  const { navigate, dark } = useApp()
  const [selectedCity, setSelectedCity] = useState('All Cities')
  const [selectedCap, setSelectedCap] = useState('Any Capacity')
  const [maxPrice, setMaxPrice] = useState(600000)
  const [sortBy, setSortBy] = useState('Recommended')
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const border = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'
  const inputBg = dark ? 'bg-navy/40 border-white/10 text-white' : 'bg-white border-navy/15 text-navy'
  const filterBg = dark ? 'bg-darkcard border-white/8' : 'bg-white border-navy/8'

  const filtered = venues.filter((v) => {
    const cityMatch = selectedCity === 'All Cities' || v.city === selectedCity
    const priceMatch = v.price <= maxPrice
    const queryMatch = searchQuery === '' || v.name.toLowerCase().includes(searchQuery.toLowerCase()) || v.city.toLowerCase().includes(searchQuery.toLowerCase())
    const capMatch =
      selectedCap === 'Any Capacity' ||
      (selectedCap === 'Up to 200' && v.capacity <= 200) ||
      (selectedCap === '200–500' && v.capacity > 200 && v.capacity <= 500) ||
      (selectedCap === '500–1000' && v.capacity > 500 && v.capacity <= 1000) ||
      (selectedCap === '1000+' && v.capacity > 1000)
    return cityMatch && priceMatch && queryMatch && capMatch
  }).sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price
    if (sortBy === 'Price: High to Low') return b.price - a.price
    if (sortBy === 'Rating') return b.rating - a.rating
    return 0
  })

  return (
    <div className="min-h-screen pt-20">
      {/* Page header */}
      <div
        className="py-14 px-4 text-center relative overflow-hidden"
        style={{
          background: dark
            ? 'linear-gradient(135deg, #0A0F1A 0%, #111827 100%)'
            : 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.1) 0%, transparent 60%)' }}
        />
        <div className="relative">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-3">Discover</p>
          <h1
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Browse All Venues
          </h1>
          <p className="text-white/55 max-w-lg mx-auto text-sm">
            {filtered.length} venues available · Filter by city, capacity, and budget
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Search + filter bar */}
        <div className={`flex flex-col md:flex-row gap-3 mb-8 p-4 rounded-2xl border ${filterBg}`}>
          {/* Search */}
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search venue name or city…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all input-gold ${inputBg}`}
            />
          </div>

          {/* City */}
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none cursor-pointer ${inputBg}`}
          >
            {cities.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Capacity */}
          <select
            value={selectedCap}
            onChange={(e) => setSelectedCap(e.target.value)}
            className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none cursor-pointer ${inputBg}`}
          >
            {capacities.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none cursor-pointer ${inputBg}`}
          >
            {sortOptions.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Price range */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm ${textMuted}`}>Max Budget</span>
            <span className="text-sm font-semibold text-gold">₹{(maxPrice / 1000).toFixed(0)}K</span>
          </div>
          <input
            type="range"
            min={50000}
            max={600000}
            step={10000}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${((maxPrice - 50000) / 550000) * 100}%, ${dark ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)'} ${((maxPrice - 50000) / 550000) * 100}%, ${dark ? 'rgba(255,255,255,0.15)' : 'rgba(15,23,42,0.12)'} 100%)`,
            }}
          />
        </div>

        {/* Active filters */}
        {(selectedCity !== 'All Cities' || selectedCap !== 'Any Capacity') && (
          <div className="flex items-center gap-2 flex-wrap mb-6">
            <span className={`text-xs ${textMuted}`}>Active filters:</span>
            {selectedCity !== 'All Cities' && (
              <button
                onClick={() => setSelectedCity('All Cities')}
                className="tag-badge flex items-center gap-1.5"
              >
                {selectedCity}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            {selectedCap !== 'Any Capacity' && (
              <button
                onClick={() => setSelectedCap('Any Capacity')}
                className="tag-badge flex items-center gap-1.5"
              >
                {selectedCap}
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* Results count */}
        <p className={`text-sm ${textMuted} mb-6`}>
          Showing <strong className={dark ? 'text-white' : 'text-navy'}>{filtered.length}</strong> venues
        </p>

        {/* Venue grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">🏛️</div>
            <h3
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              No venues found
            </h3>
            <p className={`text-sm ${textMuted}`}>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((venue) => (
              <div
                key={venue.id}
                className={`venue-card ${cardBg} rounded-3xl border ${border} overflow-hidden shadow-sm hover:shadow-xl cursor-pointer`}
                onClick={() => navigate('venue-detail', venue.id)}
              >
                <div className="relative overflow-hidden h-52">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="venue-card-img w-full h-full object-cover bg-navy/20"
                  />
                  <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                    {venue.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="tag-badge backdrop-blur-sm text-xs">{tag}</span>
                    ))}
                  </div>
                  <div
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                      venue.available ? 'bg-success/85 text-white' : 'bg-red-500/85 text-white'
                    }`}
                  >
                    {venue.available ? '✓ Available' : '✗ Booked'}
                  </div>
                  {/* Wishlist */}
                  <button
                    className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-gold/30 transition-all"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3
                      className="font-bold text-sm leading-tight"
                      style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                    >
                      {venue.name}
                    </h3>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <svg className="w-3 h-3" fill="#D4AF37" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-xs font-semibold text-gold">{venue.rating}</span>
                      <span className={`text-xs ${textMuted}`}>({venue.reviews})</span>
                    </div>
                  </div>

                  <p className={`text-xs ${textMuted} mb-3 flex items-center gap-1`}>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {venue.location}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)' }}>
                    <div>
                      <span className="text-gold font-bold text-base">₹{(venue.price / 1000).toFixed(0)}K</span>
                      <span className={`text-xs ${textMuted} ml-1`}>/day</span>
                    </div>
                    <span className={`text-xs ${textMuted}`}>👥 {venue.capacity.toLocaleString()} guests</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
