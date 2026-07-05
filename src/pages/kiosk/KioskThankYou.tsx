import { useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { KioskScreen } from './types'

interface Props {
  onAdvance: (screen: KioskScreen) => void
  onLogoTap: () => void
}

export default function KioskThankYou({ onAdvance, onLogoTap }: Props) {
  useEffect(() => {
    const t = setTimeout(() => onAdvance('attract'), 4000)
    return () => clearTimeout(t)
  }, [onAdvance])

  return (
    <div
      className="kiosk-screen flex flex-col items-center justify-center text-white text-center px-12"
      style={{ background: '#1B3A6B' }}
    >
      <button onClick={onLogoTap} className="focus:outline-none select-none mb-10">
        <img
          src="/starhealth-logo.jpg"
          alt="StarHealth"
          className="h-14 w-auto object-contain brightness-0 invert"
        />
      </button>

      <div
        className="text-8xl mb-8"
        style={{ lineHeight: 1 }}
      >
        🌟
      </div>

      <h1
        className="font-bold mb-4"
        style={{ fontSize: '3.5rem', lineHeight: 1.15 }}
      >
        Thank you for using Skin-Sync!
      </h1>

      <p className="text-blue-200 mb-10" style={{ fontSize: '1.5rem' }}>
        Continue your recovery journey online
      </p>

      <div
        className="rounded-2xl p-8 mb-8"
        style={{ background: 'rgba(255,255,255,0.12)' }}
      >
        <QRCodeSVG
          value="https://skin-sync-three.vercel.app"
          size={200}
          fgColor="white"
          bgColor="transparent"
          level="M"
        />
      </div>

      <p
        className="font-semibold text-blue-100 mb-2"
        style={{ fontSize: '1.5rem' }}
      >
        skin-sync-three.vercel.app
      </p>
      <p className="text-blue-300" style={{ fontSize: '1.1rem' }}>
        Free 30-day tracker · Personalised recommendations · No registration required
      </p>

      <p className="text-blue-400 mt-10" style={{ fontSize: '1rem' }}>
        Returning to home screen in a moment…
      </p>
    </div>
  )
}
