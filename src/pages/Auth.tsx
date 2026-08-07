import { useState } from 'react'
import { useApp } from '../App'

interface Props {
  mode: 'login' | 'register'
}

export default function Auth({ mode }: Props) {
  const { navigate, dark, setIsLoggedIn } = useApp()
  const [tab, setTab] = useState(mode)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [showPass, setShowPass] = useState(false)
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
      setIsLoggedIn(true)
      navigate('dashboard')
    }, 1200)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center pt-16 pb-10 px-4 relative"
      style={{
        background: dark
          ? 'linear-gradient(135deg, #0A0F1A 0%, #0F172A 50%, #0A0F1A 100%)'
          : 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #F8FAFC 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <button onClick={() => navigate('home')} className="inline-flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-navy font-bold text-xl"
              style={{ background: 'linear-gradient(135deg, #D4AF37, #F5E18A, #B8952E)' }}
            >
              V
            </div>
            <span
              className="font-bold text-2xl"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              <span style={{ color: '#D4AF37' }}>Vivah</span>
              <span className={dark ? 'text-white' : 'text-navy'}> Mahal</span>
            </span>
          </button>
        </div>

        <div className={`${cardBg} rounded-3xl border ${border} p-7 shadow-2xl shadow-black/8`}>
          {/* Tabs */}
          <div className={`flex gap-1 p-1 rounded-2xl border mb-6 ${dark ? 'bg-navy/40 border-white/8' : 'bg-navy/4 border-navy/8'}`}>
            {(['login', 'register'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  tab === t ? 'text-navy' : dark ? 'text-white/50 hover:text-white/70' : 'text-navy/50 hover:text-navy/70'
                }`}
                style={tab === t ? { background: 'linear-gradient(135deg, #D4AF37, #F5E18A)' } : {}}
              >
                {t === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          {/* Title */}
          <div className="mb-6">
            <h1
              className="text-2xl font-bold mb-1"
              style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
            >
              {tab === 'login' ? 'Welcome Back' : 'Join Vivah Mahal'}
            </h1>
            <p className={`text-sm ${textMuted}`}>
              {tab === 'login'
                ? 'Sign in to manage your wedding bookings.'
                : 'Create an account to start booking premium venues.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <>
                <div>
                  <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Priya Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputCls}
                    required
                  />
                </div>
                <div>
                  <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputCls}
                    required
                  />
                </div>
              </>
            )}

            <div>
              <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Email Address</label>
              <input
                type="email"
                placeholder="priya@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputCls}
                required
              />
            </div>

            <div>
              <label className={`text-xs ${textMuted} block mb-1.5 font-medium`}>Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder={tab === 'register' ? 'Create a strong password' : 'Enter your password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${inputCls} pr-11`}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className={`absolute right-3.5 top-1/2 -translate-y-1/2 ${textMuted} hover:text-gold transition-colors`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {showPass ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            {tab === 'login' && (
              <div className="flex justify-end">
                <button type="button" className="text-xs text-gold hover:text-gold-dark transition-colors">
                  Forgot password?
                </button>
              </div>
            )}

            {tab === 'register' && (
              <div className="flex items-start gap-2.5">
                <input type="checkbox" id="terms" className="mt-0.5 accent-gold" required />
                <label htmlFor="terms" className={`text-xs ${textMuted} leading-relaxed`}>
                  I agree to the{' '}
                  <button type="button" className="text-gold hover:underline">Terms of Service</button>{' '}
                  and{' '}
                  <button type="button" className="text-gold hover:underline">Privacy Policy</button>
                </label>
              </div>
            )}

            <button
              type="submit"
              className="btn-gold w-full py-3.5 rounded-2xl font-bold text-navy text-sm flex items-center justify-center gap-2 mt-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {tab === 'login' ? 'Signing in…' : 'Creating account…'}
                </>
              ) : (
                tab === 'login' ? 'Sign In →' : 'Create Account →'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px" style={{ background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }} />
            <span className={`text-xs ${textMuted}`}>or continue with</span>
            <div className="flex-1 h-px" style={{ background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)' }} />
          </div>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { name: 'Google', icon: 'G', color: '#EA4335' },
              { name: 'Facebook', icon: 'f', color: '#1877F2' },
            ].map((provider) => (
              <button
                key={provider.name}
                className={`flex items-center justify-center gap-2.5 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                  dark
                    ? 'border-white/10 text-white hover:bg-white/5'
                    : 'border-navy/12 text-navy hover:bg-navy/3'
                }`}
              >
                <span className="font-bold" style={{ color: provider.color }}>{provider.icon}</span>
                {provider.name}
              </button>
            ))}
          </div>

          {/* Switch */}
          <p className={`text-center text-sm ${textMuted}`}>
            {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setTab(tab === 'login' ? 'register' : 'login')}
              className="text-gold font-semibold hover:text-gold-dark transition-colors"
            >
              {tab === 'login' ? 'Sign up free' : 'Sign in'}
            </button>
          </p>
        </div>

        {/* Trust badges */}
        <div className={`flex items-center justify-center gap-6 mt-6 text-xs ${textMuted}`}>
          {['🔒 SSL Secured', '✓ Verified', '⭐ 4.9 Rated'].map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
