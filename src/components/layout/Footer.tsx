import { Link } from 'react-router-dom'
import { ExternalLink, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <img
              src="/starhealth-logo.jpg"
              alt="StarHealth Mom Essentials"
              className="h-10 w-auto object-contain mb-4 brightness-0 invert"
            />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Helping Singapore families find safe, effective eczema relief through Graham's Natural Alternatives — TGA-listed, steroid-free, trusted since 2002.
            </p>
            <div className="flex items-center gap-1 mt-3 text-xs text-slate-500">
              <Mail className="w-3 h-3" />
              <span>hello@starhealth.sg</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/quiz" className="hover:text-white transition-colors">Skin Assessment</Link></li>
              <li><Link to="/tracker" className="hover:text-white transition-colors">30-Day Tracker</Link></li>
              <li><Link to="/proof" className="hover:text-white transition-colors">Results Wall</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="https://shopee.sg/starhealth" target="_blank" rel="noopener noreferrer"
                   className="hover:text-white transition-colors flex items-center gap-1">
                  Shop on Shopee <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li className="text-slate-500">Eczema &amp; Psoriasis Cream</li>
              <li className="text-slate-500">Baby Natural Eczema Cream</li>
              <li className="text-slate-500">Rosacea Cream</li>
              <li className="text-slate-500">Scalp Relief Shampoo</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2025 StarHealth Pte Ltd. All rights reserved. Powered by Graham's Natural Alternatives.</p>
          <div className="flex items-center gap-4">
            <p>Graham's products are TGA-listed in Australia. This tool does not constitute medical advice.</p>
            <Link to="/channels" className="text-slate-600 hover:text-white transition-colors whitespace-nowrap">
              📦 Channel Strategy
            </Link>
            <Link to="/community" className="text-slate-600 hover:text-white transition-colors whitespace-nowrap">
              🤝 Community Strategy
            </Link>
            <Link to="/carbon" className="text-slate-600 hover:text-white transition-colors whitespace-nowrap">
              🌿 Carbon Report
            </Link>
            <Link to="/qr" className="text-slate-600 hover:text-white transition-colors whitespace-nowrap">
              Staff Resources
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
