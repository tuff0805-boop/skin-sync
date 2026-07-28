import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Landing from '@/pages/Landing'
import Quiz from '@/pages/Quiz'
import Result from '@/pages/Result'
import Tracker from '@/pages/Tracker'
import ProofWall from '@/pages/ProofWall'
import Kiosk from '@/pages/kiosk/Kiosk'
import Shopee from '@/pages/Shopee'
import QRHandout from '@/pages/QRHandout'
import Carbon from '@/pages/Carbon'
import Channels from '@/pages/Channels'
import Community from '@/pages/Community'
import Guidance from '@/pages/Guidance'
import Membership from '@/pages/Membership'
import Products from '@/pages/Products'
import Dashboard from '@/pages/Dashboard'

function AppShell() {
  const location = useLocation()
  const isKiosk = location.pathname === '/kiosk'

  if (isKiosk) {
    return <Kiosk />
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
          <Route path="/tracker" element={<Tracker />} />
          <Route path="/proof" element={<ProofWall />} />
          <Route path="/shopee" element={<Shopee />} />
          <Route path="/qr" element={<QRHandout />} />
          <Route path="/carbon" element={<Carbon />} />
          <Route path="/channels" element={<Channels />} />
          <Route path="/community" element={<Community />} />
          <Route path="/guidance" element={<Guidance />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/products" element={<Products />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/kiosk" element={<Kiosk />} />
        <Route path="/*" element={<AppShell />} />
      </Routes>
    </BrowserRouter>
  )
}
