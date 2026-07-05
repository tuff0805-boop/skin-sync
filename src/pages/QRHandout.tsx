import { QRCodeSVG } from 'qrcode.react'
import { Printer } from 'lucide-react'

const NAVY = '#1B3A6B'

export default function QRHandout() {
  return (
    <>
      {/* ── Print styles ── */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-only { display: flex !important; }
          body { margin: 0; padding: 0; }
          .qr-page {
            min-height: unset !important;
            padding: 24px !important;
            box-shadow: none !important;
          }
          .qr-card {
            box-shadow: none !important;
            border: none !important;
            padding: 0 !important;
            max-width: 100% !important;
          }
          .secondary-section { display: none !important; }
        }
      `}</style>

      <div className="qr-page min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center font-sans">
        {/* Staff note — screen only */}
        <div
          className="no-print w-full max-w-lg mb-5 px-4 py-2.5 rounded-lg text-sm font-medium text-white text-center"
          style={{ background: NAVY }}
        >
          📋 Staff: Place this card at every roadshow station and include in sample kit bags
        </div>

        {/* ── Main card ── */}
        <div
          className="qr-card bg-white rounded-2xl shadow-md border border-gray-100 w-full max-w-lg px-8 py-10 flex flex-col items-center text-center"
        >
          {/* Logo */}
          <img
            src="/starhealth-logo.jpg"
            alt="StarHealth Mom Essentials"
            className="h-14 w-auto object-contain mb-7"
          />

          {/* Headline */}
          <h1
            className="font-bold text-[#1A1A2E] mb-3 leading-tight"
            style={{ fontSize: '1.55rem' }}
          >
            Scan to Start Your Free Skin Assessment
          </h1>
          <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-sm">
            Get your personalised Graham's product recommendation in 60 seconds — then track your 30-day recovery for free.
          </p>

          {/* Primary QR */}
          <div
            className="p-5 rounded-2xl border-2 mb-4"
            style={{ borderColor: NAVY }}
          >
            <QRCodeSVG
              value="https://skin-sync-three.vercel.app/quiz"
              size={260}
              fgColor={NAVY}
              bgColor="transparent"
              level="M"
              imageSettings={{
                src: '/starhealth-logo.jpg',
                height: 36,
                width: 36,
                excavate: true,
              }}
            />
          </div>

          {/* URL */}
          <p
            className="text-slate-400 text-xs tracking-tight mb-7"
            style={{ fontFamily: 'monospace' }}
          >
            skin-sync-three.vercel.app/quiz
          </p>

          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 flex-wrap mb-8">
            {['✓ TGA Listed', '✓ Steroid-Free', '✓ Safe from 2 Years Old'].map((badge) => (
              <span
                key={badge}
                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: '#EEF2F8', color: NAVY }}
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gray-100 mb-8" />

          {/* Secondary QR — screen + print hidden on print */}
          <div className="secondary-section flex flex-col items-center w-full">
            <p className="text-slate-500 text-xs mb-4 max-w-xs leading-relaxed">
              Already done the quiz? Scan here to access your{' '}
              <span className="font-semibold" style={{ color: NAVY }}>30-Day Tracker</span>
            </p>
            <div
              className="p-3 rounded-xl border"
              style={{ borderColor: '#EEF2F8' }}
            >
              <QRCodeSVG
                value="https://skin-sync-three.vercel.app/tracker"
                size={140}
                fgColor={NAVY}
                bgColor="transparent"
                level="M"
              />
            </div>
            <p
              className="text-slate-300 text-[10px] mt-2 tracking-tight"
              style={{ fontFamily: 'monospace' }}
            >
              skin-sync-three.vercel.app/tracker
            </p>
          </div>

          {/* Footer branding */}
          <div className="w-full h-px bg-gray-100 mt-8 mb-6" />
          <p className="text-slate-400 text-xs text-center leading-relaxed">
            Powered by Graham's Natural Alternatives · StarHealth Singapore
            <br />
            Available at{' '}
            <span className="font-semibold text-slate-500">Guardian · Watsons · Unity</span>
          </p>
        </div>

        {/* Print button — screen only */}
        <button
          className="no-print mt-8 flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white text-sm transition-opacity hover:opacity-90 active:scale-95"
          style={{ background: NAVY }}
          onClick={() => window.print()}
        >
          <Printer className="w-4 h-4" />
          Print This Page →
        </button>

        <p className="no-print mt-3 text-xs text-slate-400">
          Prints cleanly to A5 · No navbar · No buttons
        </p>
      </div>
    </>
  )
}
