import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Landing from '@/pages/Landing'
import Quiz from '@/pages/Quiz'
import Result from '@/pages/Result'
import Tracker from '@/pages/Tracker'
import ProofWall from '@/pages/ProofWall'

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/result" element={<Result />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/proof" element={<ProofWall />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
