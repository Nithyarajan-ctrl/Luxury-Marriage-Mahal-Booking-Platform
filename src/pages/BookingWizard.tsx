import { useState } from 'react'
import { useApp } from '../App'
import { venues, packages } from '../data/venues'

const STEPS = ['Date & Time', 'Guest Count', 'Package', 'Payment', 'Confirmation']

function StepIndicator({ current }: { current: number }) {
  const { dark } = useApp()
  return (
    <div className="flex items-center justify-center mb-10">
      {STEPS.map((label, i) => (
        <div key={label} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                i < current
                  ? 'bg-success text-white'
                  : i === current
                  ? 'text-navy'
                  : dark
                  ? 'bg-white/10 text-white/40'
                  : 'bg-navy/10 text-navy/40'
              }`}
              style={i === current ? { background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' } : {}}
            >
              {i < current ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                i + 1
              )}
            </div>
            <span
              className={`text-xs mt-1.5 hidden sm:block font-medium whitespace-nowrap ${
                i === current ? 'text-gold' : dark ? 'text-white/35' : 'text-navy/40'
              }`}
            >
              {label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className="w-10 sm:w-16 h-0.5 mx-1 transition-all duration-500"
              style={{
                background: i < current
                  ? 'linear-gradient(90deg, #10B981, #10B981)'
                  : dark ? 'rgba(255,255,255,0.1)' : 'rgba(15,23,42,0.1)',
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

export default function BookingWizard() {
  const { navigate, dark, selectedVenueId } = useApp()
  const venue = venues.find((v) => v.id === selectedVenueId) ?? venues[0]

  const [step, setStep] = useState(0)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('evening')
  const [guests, setGuests] = useState(200)
  const [selectedPkg, setSelectedPkg] = useState(packages[1].id)
  const [payMethod, setPayMethod] = useState('card')
  const [cardNum, setCardNum] = useState('')
  const [cardName, setCardName] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvv, setCardCvv] = useState('')

  const pkg = packages.find((p) => p.id === selectedPkg) ?? packages[0]
  const total = venue.price + pkg.price
  const platformFee = Math.round(total * 0.03)
  const grandTotal = total + platformFee

  const cardBg = dark ? 'bg-darkcard' : 'bg-white'
  const border = dark ? 'border-white/8' : 'border-navy/8'
  const textMuted = dark ? 'text-white/50' : 'text-navy/55'
  const inputCls = `w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all input-gold ${
    dark ? 'bg-navy/40 border-white/10 text-white placeholder:text-white/30' : 'bg-white border-navy/15 text-navy placeholder:text-navy/35'
  }`

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Progress bar */}
      <div className="h-1 bg-gradient-to-r from-gold to-gold-light" style={{ width: `${((step + 1) / STEPS.length) * 100}%`, transition: 'width 0.5s ease' }} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-gold text-sm font-semibold tracking-widest uppercase mb-2">Booking Wizard</p>
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
          >
            Book {venue.name}
          </h1>
          <p className={`text-sm ${textMuted} mt-2`}>{venue.location}</p>
        </div>

        <StepIndicator current={step} />

        {/* Step panels */}
        <div className={`${cardBg} rounded-3xl border ${border} p-6 md:p-8 shadow-xl`}>
          {/* Step 1: Date */}
          {step === 0 && (
            <div className="space-y-5">
              <h2 className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Select Your Wedding Date
              </h2>
              <div>
                <label className={`text-sm ${textMuted} block mb-2`}>Wedding Date *</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputCls}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className={`text-sm ${textMuted} block mb-2`}>Preferred Session</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'morning', label: 'Morning', time: '8AM – 1PM', icon: '🌅' },
                    { id: 'afternoon', label: 'Afternoon', time: '1PM – 6PM', icon: '☀️' },
                    { id: 'evening', label: 'Evening', time: '6PM – 12AM', icon: '🌙' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTime(t.id)}
                      className={`p-4 rounded-2xl border text-center transition-all ${
                        time === t.id
                          ? 'border-gold bg-gold/10'
                          : dark
                          ? 'border-white/10 hover:border-gold/30'
                          : 'border-navy/12 hover:border-gold/40'
                      }`}
                    >
                      <div className="text-2xl mb-1.5">{t.icon}</div>
                      <p className="font-semibold text-sm">{t.label}</p>
                      <p className={`text-xs ${textMuted}`}>{t.time}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Guests */}
          {step === 1 && (
            <div className="space-y-5">
              <h2 className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                How Many Guests?
              </h2>
              <div
                className={`p-6 rounded-2xl border ${dark ? 'border-white/8 bg-white/3' : 'border-navy/8 bg-navy/2'} text-center`}
              >
                <div className="flex items-center justify-center gap-6">
                  <button
                    onClick={() => setGuests(Math.max(50, guests - 50))}
                    className={`w-12 h-12 rounded-full border text-xl font-bold transition-all hover:border-gold hover:text-gold ${
                      dark ? 'border-white/15 text-white' : 'border-navy/20 text-navy'
                    }`}
                  >
                    −
                  </button>
                  <div>
                    <span
                      className="text-5xl font-bold"
                      style={{ color: '#D4AF37', fontFamily: 'Playfair Display, Georgia, serif' }}
                    >
                      {guests}
                    </span>
                    <p className={`text-sm ${textMuted} mt-1`}>guests invited</p>
                  </div>
                  <button
                    onClick={() => setGuests(Math.min(venue.capacity, guests + 50))}
                    className={`w-12 h-12 rounded-full border text-xl font-bold transition-all hover:border-gold hover:text-gold ${
                      dark ? 'border-white/15 text-white' : 'border-navy/20 text-navy'
                    }`}
                  >
                    +
                  </button>
                </div>
                <input
                  type="range"
                  min={50}
                  max={venue.capacity}
                  step={50}
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full mt-6"
                  style={{
                    background: `linear-gradient(to right, #D4AF37 0%, #D4AF37 ${((guests - 50) / (venue.capacity - 50)) * 100}%, rgba(15,23,42,0.15) ${((guests - 50) / (venue.capacity - 50)) * 100}%, rgba(15,23,42,0.15) 100%)`,
                  }}
                />
              </div>
              <div className={`p-4 rounded-xl border ${dark ? 'border-gold/20 bg-gold/5' : 'border-gold/25 bg-gold/5'}`}>
                <p className="text-sm text-gold font-medium">
                  ✓ This venue can comfortably accommodate up to {venue.capacity.toLocaleString()} guests.
                  {guests > venue.capacity * 0.8 && (
                    <span className="ml-1 text-orange-400"> High occupancy – consider additional seating arrangements.</span>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Package */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Choose Your Package
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {packages.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPkg(p.id)}
                    className={`text-left p-5 rounded-2xl border transition-all ${
                      selectedPkg === p.id
                        ? 'border-gold bg-gold/8 shadow-md shadow-gold/10'
                        : dark
                        ? 'border-white/8 hover:border-gold/30'
                        : 'border-navy/8 hover:border-gold/30'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                        style={{ background: p.gradient }}
                      >
                        {p.icon}
                      </div>
                      {selectedPkg === p.id && (
                        <div className="w-5 h-5 rounded-full bg-gold flex items-center justify-center">
                          <svg className="w-3 h-3 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <h3 className="font-bold text-sm mb-0.5" style={{ color: p.color }}>{p.name}</h3>
                    <p className="text-gold font-bold text-lg mb-1">₹{(p.price / 1000).toFixed(0)}K</p>
                    <p className={`text-xs ${textMuted}`}>{p.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {step === 3 && (
            <div className="space-y-5">
              <h2 className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Secure Payment
              </h2>

              {/* Order summary */}
              <div className={`p-4 rounded-2xl border ${dark ? 'border-white/8 bg-white/3' : 'border-navy/8 bg-navy/2'} space-y-2`}>
                <h3 className="font-semibold text-sm mb-3">Order Summary</h3>
                {[
                  { label: venue.name, value: `₹${(venue.price / 1000).toFixed(0)}K` },
                  { label: `${pkg.name} Package`, value: `₹${(pkg.price / 1000).toFixed(0)}K` },
                  { label: 'Platform fee (3%)', value: `₹${(platformFee / 1000).toFixed(1)}K` },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm">
                    <span className={textMuted}>{row.label}</span>
                    <span>{row.value}</span>
                  </div>
                ))}
                <div className={`flex justify-between font-bold border-t ${border} pt-2 mt-2`}>
                  <span>Grand Total</span>
                  <span className="text-gold">₹{(grandTotal / 1000).toFixed(1)}K</span>
                </div>
              </div>

              {/* Payment method */}
              <div>
                <label className={`text-sm ${textMuted} block mb-3`}>Payment Method</label>
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {['card', 'upi', 'netbanking'].map((method) => (
                    <button
                      key={method}
                      onClick={() => setPayMethod(method)}
                      className={`p-3 rounded-xl border text-center text-xs font-semibold transition-all ${
                        payMethod === method
                          ? 'border-gold bg-gold/10 text-gold'
                          : dark
                          ? 'border-white/10 text-white/60 hover:border-gold/30'
                          : 'border-navy/12 text-navy/60 hover:border-gold/30'
                      }`}
                    >
                      {method === 'card' ? '💳 Card' : method === 'upi' ? '📱 UPI' : '🏦 Net Banking'}
                    </button>
                  ))}
                </div>

                {payMethod === 'card' && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Card Number"
                      value={cardNum}
                      onChange={(e) => setCardNum(e.target.value.replace(/\D/g, '').slice(0, 16))}
                      className={inputCls}
                      maxLength={16}
                    />
                    <input
                      type="text"
                      placeholder="Cardholder Name"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className={inputCls}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className={inputCls}
                        maxLength={5}
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        className={inputCls}
                        maxLength={3}
                      />
                    </div>
                  </div>
                )}

                {payMethod === 'upi' && (
                  <div className="text-center p-8">
                    <div
                      className="w-36 h-36 mx-auto rounded-2xl mb-4 flex items-center justify-center text-4xl"
                      style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' }}
                    >
                      📱
                    </div>
                    <p className={`text-sm ${textMuted}`}>Scan QR code or enter UPI ID</p>
                    <input type="text" placeholder="yourname@upi" className={`${inputCls} mt-3`} />
                  </div>
                )}

                {payMethod === 'netbanking' && (
                  <select className={inputCls}>
                    <option>Select your bank</option>
                    {['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak Mahindra'].map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-success">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                256-bit SSL encrypted · Your data is safe
              </div>
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 4 && (
            <div className="text-center py-8">
              <div
                className="w-20 h-20 rounded-full mx-auto mb-5 flex items-center justify-center animate-pulse-gold"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' }}
              >
                <svg className="w-10 h-10 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2
                className="text-3xl font-bold mb-3"
                style={{ fontFamily: 'Playfair Display, Georgia, serif', color: '#D4AF37' }}
              >
                Booking Confirmed!
              </h2>
              <p className={`${textMuted} mb-2 text-sm max-w-sm mx-auto`}>
                Congratulations! Your venue has been successfully booked. A confirmation has been sent to your registered email.
              </p>
              <div className={`inline-block px-4 py-2 rounded-xl border ${dark ? 'border-gold/20 bg-gold/8' : 'border-gold/25 bg-gold/8'} text-gold font-semibold text-sm mb-8`}>
                Booking ID: #VIM-{Math.random().toString(36).substring(2, 8).toUpperCase()}
              </div>

              <div className={`p-5 rounded-2xl border ${border} text-left space-y-3 mb-8`}>
                <h3 className="font-semibold text-sm mb-3">Booking Details</h3>
                {[
                  { label: 'Venue', value: venue.name },
                  { label: 'Location', value: venue.location },
                  { label: 'Date', value: date || 'Sep 15, 2026' },
                  { label: 'Session', value: time.charAt(0).toUpperCase() + time.slice(1) },
                  { label: 'Guests', value: `${guests} persons` },
                  { label: 'Package', value: `${pkg.name} Package` },
                  { label: 'Total Paid', value: `₹${(grandTotal / 1000).toFixed(1)}K` },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm">
                    <span className={textMuted}>{row.label}</span>
                    <span className="font-medium text-right max-w-xs">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={() => navigate('dashboard')}
                  className="btn-gold px-6 py-3 rounded-2xl font-semibold text-navy text-sm"
                >
                  View My Bookings
                </button>
                <button
                  onClick={() => navigate('home')}
                  className={`px-6 py-3 rounded-2xl text-sm font-semibold border transition-all ${
                    dark ? 'border-white/15 text-white hover:bg-white/5' : 'border-navy/20 text-navy hover:bg-navy/5'
                  }`}
                >
                  Back to Home
                </button>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          {step < 4 && (
            <div className="flex items-center justify-between mt-8 pt-6 border-t" style={{ borderColor: dark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)' }}>
              <button
                onClick={() => step === 0 ? navigate('venue-detail') : setStep(step - 1)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  dark ? 'border-white/15 text-white hover:bg-white/5' : 'border-navy/20 text-navy hover:bg-navy/5'
                }`}
              >
                ← {step === 0 ? 'Cancel' : 'Previous'}
              </button>
              <div className={`text-xs ${textMuted}`}>Step {step + 1} of {STEPS.length}</div>
              <button
                onClick={() => setStep(step + 1)}
                className="btn-gold px-6 py-2.5 rounded-xl font-semibold text-navy text-sm"
                disabled={step === 0 && !date}
              >
                {step === 3 ? 'Confirm & Pay →' : 'Continue →'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
