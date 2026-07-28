import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks: { to: string; label: string; internal?: boolean }[] = [
  { to: '/', label: 'Home' },
  { to: '/quiz', label: 'Skin Assessment' },
  { to: '/products', label: 'Shop' },
  { to: '/tracker', label: '30-Day Tracker' },
  { to: '/proof', label: 'Results Wall' },
  { to: '/guidance', label: 'AI Skin Guidance' },
  { to: '/membership', label: 'Membership' },
  { to: '/dashboard', label: 'Analytics', internal: true },
]

export default function Navbar() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {/* StarHealth red accent bar */}
      <div className="h-1 bg-brand-red w-full" />

      <div className="bg-white border-b border-brand-light shadow-sm">
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="/starhealth-logo.jpg"
              alt="StarHealth Mom Essentials"
              className="h-10 w-auto object-contain"
              loading="lazy"
              decoding="async"
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5',
                  location.pathname === link.to
                    ? 'bg-brand-light text-brand-navy'
                    : 'text-slate-600 hover:text-brand-navy hover:bg-brand-light'
                )}
              >
                {link.label}
                {link.internal && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold text-white leading-none" style={{ background: '#64748B' }}>
                    INT
                  </span>
                )}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Button size="sm" asChild>
              <Link to="/quiz">Free Assessment</Link>
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-brand-light"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-b border-brand-light px-4 pb-4 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  'flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === link.to
                    ? 'bg-brand-light text-brand-navy'
                    : 'text-slate-600 hover:bg-brand-light'
                )}
              >
                {link.label}
                {link.internal && (
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold text-white leading-none" style={{ background: '#64748B' }}>
                    INT
                  </span>
                )}
              </Link>
            ))}
            <Button className="w-full mt-2" size="sm" asChild>
              <Link to="/quiz" onClick={() => setMenuOpen(false)}>Free Skin Assessment</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
