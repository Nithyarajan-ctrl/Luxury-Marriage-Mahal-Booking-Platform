import { useState, useEffect, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Venues from './pages/Venues'
import VenueDetail from './pages/VenueDetail'
import BookingWizard from './pages/BookingWizard'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Auth from './pages/Auth'
import Contact from './pages/Contact'

export type Page =
  | 'home'
  | 'venues'
  | 'venue-detail'
  | 'booking'
  | 'dashboard'
  | 'admin'
  | 'login'
  | 'register'
  | 'contact'

interface AppContextType {
  page: Page
  navigate: (p: Page, venueId?: number) => void
  dark: boolean
  toggleDark: () => void
  selectedVenueId: number
  isLoggedIn: boolean
  setIsLoggedIn: (v: boolean) => void
  bookingVenueId: number
  setBookingVenueId: (id: number) => void
}

export const AppContext = createContext<AppContextType>({} as AppContextType)

export function useApp() {
  return useContext(AppContext)
}

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [dark, setDark] = useState(false)
  const [selectedVenueId, setSelectedVenueId] = useState(1)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [bookingVenueId, setBookingVenueId] = useState(1)

  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])

  // Intersection observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    const elements = document.querySelectorAll('.section-animate')
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [page])

  const navigate = (p: Page, venueId?: number) => {
    if (venueId !== undefined) setSelectedVenueId(venueId)
    setPage(p)
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 10)
  }

  const toggleDark = () => setDark((d) => !d)

  const noFooterPages: Page[] = []

  const bg = dark ? 'bg-darkbg text-white' : 'bg-pearl text-navy'

  return (
    <AppContext.Provider
      value={{
        page,
        navigate,
        dark,
        toggleDark,
        selectedVenueId,
        isLoggedIn,
        setIsLoggedIn,
        bookingVenueId,
        setBookingVenueId,
      }}
    >
      <div className={`min-h-screen transition-colors duration-500 ${bg}`}>
        <Navbar />
        <main>
          {page === 'home' && <Home />}
          {page === 'venues' && <Venues />}
          {page === 'venue-detail' && <VenueDetail />}
          {page === 'booking' && <BookingWizard />}
          {page === 'dashboard' && <UserDashboard />}
          {page === 'admin' && <AdminDashboard />}
          {page === 'login' && <Auth mode="login" />}
          {page === 'register' && <Auth mode="register" />}
          {page === 'contact' && <Contact />}
        </main>
        {!noFooterPages.includes(page) && <Footer />}
      </div>
    </AppContext.Provider>
  )
}
