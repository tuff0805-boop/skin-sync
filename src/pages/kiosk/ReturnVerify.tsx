import { useEffect, useRef, useState, useCallback } from 'react'
import { GREEN, GREEN_DARK, RED_ACCENT } from './types'

const MODEL_BASE = 'https://teachablemachine.withgoogle.com/models/1A_WSZYVq/'
const PRODUCT_NAME = "Grahams Natural Baby Eczema Cream"
const GRAHAM_THRESHOLD = 0.70  // lowered from 0.85 for initial debugging — raise once detection confirmed
const WRONG_THRESHOLD = 0.70
const PREDICT_INTERVAL_MS = 500

type SubStep = 'camera' | 'loading' | 'confirm'

declare global {
  interface Window {
    tmImage?: {
      load: (
        modelURL: string,
        metadataURL: string
      ) => Promise<{
        predict: (
          el: HTMLVideoElement | HTMLCanvasElement
        ) => Promise<Array<{ className: string; probability: number }>>
      }>
    }
  }
}

interface Props {
  onDone: () => void
  onBack: () => void
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return }
    const s = document.createElement('script')
    s.src = src
    s.onload = () => resolve()
    s.onerror = () => reject(new Error(`Failed to load ${src}`))
    document.head.appendChild(s)
  })
}

function playDing() {
  try {
    const ctx = new AudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'sine'
    osc.frequency.value = 880
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3)
    osc.start()
    osc.stop(ctx.currentTime + 0.3)
  } catch {
    // AudioContext not available in this environment
  }
}

type WrongReason = 'wrong_product' | 'empty' | null
type ModelStatus = 'loading' | 'ready' | 'error'

interface DebugPred { className: string; probability: number }

const isDebug = import.meta.env.DEV || new URLSearchParams(window.location.search).get('debug') === '1'

function listCamerasAlert() {
  navigator.mediaDevices.enumerateDevices().then(devices => {
    const videoDevices = devices.filter(d => d.kind === 'videoinput')
    console.log('[SmartLoop] Camera list:', JSON.stringify(videoDevices.map(d => ({ label: d.label, id: d.deviceId.slice(0, 12) })), null, 2))
  })
}

export default function ReturnVerify({ onDone, onBack }: Props) {
  const [step, setStep] = useState<SubStep>('camera')
  const [modelStatus, setModelStatus] = useState<ModelStatus>('loading')
  const [modelError, setModelError] = useState(false)
  const [wrongReason, setWrongReason] = useState<WrongReason>(null)
  const [frozenFrame, setFrozenFrame] = useState<string | null>(null)
  const [debugPreds, setDebugPreds] = useState<DebugPred[]>([])
  const [activeCameraLabel, setActiveCameraLabel] = useState<string>('')

  // kept for compat with existing checks
  const modelLoaded = modelStatus === 'ready'

  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const modelRef = useRef<Awaited<ReturnType<NonNullable<Window['tmImage']>['load']>> | null>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const detectedRef = useRef(false) // guard against double-advance

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach(t => t.stop())
    streamRef.current = null
  }, [])

  const startCamera = useCallback(async () => {
    try {
      let stream: MediaStream

      // Primary: try known rear camera deviceId directly (bypasses all facingMode issues)
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { deviceId: { exact: '94C24E3CDC58C5210FCD' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        })
        console.log('[SmartLoop] Opened via hardcoded deviceId')
      } catch (e) {
        console.log('[SmartLoop] Hardcoded deviceId failed, falling back to enumerate:', e)

        // Step 1 — Get permission first so Safari populates device labels
        const permStream = await navigator.mediaDevices.getUserMedia({ video: true })
        permStream.getTracks().forEach(t => t.stop())

        // Step 2 — Enumerate now that labels are available
        const devices = await navigator.mediaDevices.enumerateDevices()
        const videoDevices = devices.filter(d => d.kind === 'videoinput')
        console.log('[SmartLoop] Video devices after permission:', videoDevices.map(d => ({ id: d.deviceId, label: d.label })))

        // Step 3 & 4 — Find rear camera by label, fall back to last device
        let rearCamera = videoDevices.find(d => /back|rear|environment/i.test(d.label))
        if (!rearCamera) rearCamera = videoDevices[videoDevices.length - 1]
        console.log('[SmartLoop] Selected camera:', rearCamera?.label, rearCamera?.deviceId)

        if (rearCamera?.deviceId) {
          stream = await navigator.mediaDevices.getUserMedia({
            video: { deviceId: { exact: rearCamera.deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } },
          })
        } else {
          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
        }
      }

      streamRef.current = stream
      const trackLabel = stream.getVideoTracks()[0]?.label ?? ''
      setActiveCameraLabel(trackLabel)
      console.log('[SmartLoop] Active track label:', trackLabel)

      if (videoRef.current) {
        // Set attributes imperatively before srcObject — required for iOS Safari
        // to honour the selected stream and render inline without switching cameras
        videoRef.current.setAttribute('autoplay', '')
        videoRef.current.setAttribute('muted', '')
        videoRef.current.setAttribute('playsinline', '')
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
    } catch (e) {
      console.error('Camera error:', e)
    }
  }, [])

  const captureFrame = useCallback(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    const ctx = canvas.getContext('2d')
    if (ctx) ctx.drawImage(video, 0, 0)
    setFrozenFrame(canvas.toDataURL('image/jpeg', 0.85))
  }, [])

  // Mount: load scripts + start camera
  useEffect(() => {
    let mounted = true

    const loadModel = async () => {
      try {
        // TM image 0.8 requires TF.js — load both in sequence
        await loadScript('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@3.21.0/dist/tf.min.js')
        await loadScript('https://cdn.jsdelivr.net/npm/@teachablemachine/image@0.8/dist/teachablemachine-image.min.js')
        if (!mounted || !window.tmImage) return
        console.log('[SmartLoop] tmImage available, loading model from', MODEL_BASE)
        const model = await window.tmImage.load(
          MODEL_BASE + 'model.json',
          MODEL_BASE + 'metadata.json'
        )
        console.log('[SmartLoop] Model loaded successfully', model)
        modelRef.current = model
        if (mounted) setModelStatus('ready')
      } catch (e) {
        console.error('[SmartLoop] TM model error:', e)
        if (mounted) { setModelStatus('error'); setModelError(true) }
      }
    }

    startCamera()
    loadModel()

    return () => {
      mounted = false
      stopCamera()
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [startCamera, stopCamera])

  // Prediction loop — active only when model is ready and we're on camera step
  useEffect(() => {
    if (!modelLoaded || step !== 'camera') return

    intervalRef.current = setInterval(async () => {
      const video = videoRef.current
      const model = modelRef.current
      if (!video || !model || detectedRef.current) return
      if (video.readyState < 2) return // not ready yet

      const preds = await model.predict(video)

      // Log raw predictions every tick so we can see them in DevTools
      console.log('[SmartLoop] predictions:', preds.map(p => `${p.className}: ${(p.probability * 100).toFixed(1)}%`).join(' | '))

      // Update debug overlay (top 2 by confidence)
      const sorted = [...preds].sort((a, b) => b.probability - a.probability)
      setDebugPreds(sorted.slice(0, 2))

      const get = (name: string) => preds.find(p => p.className === name)?.probability ?? 0

      const grahamConf = get("Graham's products")
      const notGrahamConf = get("Not Graham's product")
      const emptyConf = get("Empty")

      if (grahamConf >= GRAHAM_THRESHOLD) {
        detectedRef.current = true
        clearInterval(intervalRef.current!)
        captureFrame()
        stopCamera()
        setStep('loading')
        // After 1.5s loading screen, advance to confirm + play ding
        setTimeout(() => {
          setStep('confirm')
          playDing()
        }, 1500)
      } else if (notGrahamConf >= WRONG_THRESHOLD) {
        setWrongReason('wrong_product')
      } else if (emptyConf >= WRONG_THRESHOLD) {
        setWrongReason('empty')
      } else {
        setWrongReason(null)
      }
    }, PREDICT_INTERVAL_MS)

    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [modelLoaded, step, captureFrame, stopCamera])

  const handleScanAgain = useCallback(async () => {
    detectedRef.current = false
    setFrozenFrame(null)
    setWrongReason(null)
    setStep('camera')
    await startCamera()
  }, [startCamera])

  // ── Loading screen ──────────────────────────────────────────────────────────
  if (step === 'loading') {
    return (
      <div className="kiosk-screen flex flex-col bg-white">
        <KioskHeader />
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          <div className="relative w-28 h-28">
            <div className="absolute inset-0 rounded-full" style={{ border: `6px solid #E8F5E9` }} />
            <div
              className="absolute inset-0 rounded-full animate-spin"
              style={{ border: `6px solid transparent`, borderTopColor: GREEN }}
            />
            <div className="absolute inset-0 flex items-center justify-center text-4xl">✓</div>
          </div>
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2" style={{ color: GREEN_DARK }}>Analysing product…</h2>
            <p className="text-lg text-slate-500">Please wait a moment</p>
          </div>
        </div>
        <KioskFooter />
      </div>
    )
  }

  // ── Confirm modal ───────────────────────────────────────────────────────────
  if (step === 'confirm') {
    return (
      <div className="kiosk-screen flex flex-col relative overflow-hidden" style={{ background: '#F0FDF4' }}>
        {/* Frozen camera frame as background */}
        {frozenFrame && (
          <div className="absolute inset-0 z-0">
            <img src={frozenFrame} alt="" className="w-full h-full object-cover" style={{ opacity: 0.25 }} />
            <div className="absolute inset-0" style={{ background: 'rgba(240,253,244,0.82)' }} />
          </div>
        )}

        <div className="relative z-10 flex flex-col h-full">
          <KioskHeader />
          <div className="flex-1 flex items-center justify-center px-8">
            <div
              className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center animate-fade-in"
              style={{ border: `3px solid ${GREEN}` }}
            >
              <div className="text-6xl mb-4">📦</div>
              <p className="text-xl text-slate-600 mb-3 leading-relaxed">
                To confirm — is this the product you are returning?
              </p>
              <p className="text-2xl font-bold mb-8" style={{ color: GREEN_DARK }}>
                {PRODUCT_NAME}
              </p>
              <div className="flex flex-col gap-3">
                <button
                  className="w-full py-5 rounded-2xl text-white text-xl font-bold active:scale-95 transition-transform shadow-lg"
                  style={{ background: GREEN }}
                  onPointerDown={() => { stopCamera(); onDone() }}
                >
                  Yes, confirm return
                </button>
                <button
                  className="w-full py-4 rounded-2xl text-xl font-medium border-2 active:scale-95 transition-transform"
                  style={{ borderColor: GREEN, color: GREEN_DARK, background: 'white' }}
                  onPointerDown={handleScanAgain}
                >
                  No, scan again
                </button>
              </div>
            </div>
          </div>
          <KioskFooter />
        </div>
      </div>
    )
  }

  // ── Camera screen ───────────────────────────────────────────────────────────
  const isWrong = wrongReason !== null

  return (
    <div className="kiosk-screen flex flex-col bg-white">
      <div className="flex items-center justify-between px-10 py-6 border-b" style={{ borderColor: '#E8F5E9' }}>
        <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
        <div className="px-5 py-2 rounded-full font-bold text-white" style={{ background: GREEN, fontSize: '1rem' }}>
          ♻️ Smart-Loop — AI Scan
        </div>
        <button
          onPointerDown={onBack}
          className="text-slate-400 font-medium text-sm px-4 py-2 rounded-lg border border-slate-200"
        >
          ← Cancel
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-10">
        {/* Model status indicator */}
        <div className="flex items-center gap-2">
          {modelStatus === 'loading' && (
            <>
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-sm text-amber-600 font-medium">Model loading…</span>
            </>
          )}
          {modelStatus === 'ready' && (
            <>
              <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: GREEN }} />
              <span className="text-sm font-medium" style={{ color: GREEN }}>Model ready — AI scanner active</span>
            </>
          )}
          {modelStatus === 'error' && (
            <>
              <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
              <span className="text-sm text-red-600 font-medium">Model failed to load — please refresh</span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-bold text-center" style={{ color: GREEN_DARK }}>
          {modelLoaded ? 'Hold your product in front of the camera' : 'Loading AI scanner…'}
        </h1>

        {/* Camera frame */}
        <div
          className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-300"
          style={{
            width: 480,
            height: 360,
            boxShadow: isWrong
              ? `0 0 0 4px ${RED_ACCENT}, 0 8px 40px ${RED_ACCENT}44`
              : `0 8px 40px ${GREEN}33`,
          }}
        >
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'none' }}
          />

          {/* Corner bracket overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {([
              { top: 12, left: 12, borderTop: `4px solid`, borderLeft: `4px solid` },
              { top: 12, right: 12, borderTop: `4px solid`, borderRight: `4px solid` },
              { bottom: 12, left: 12, borderBottom: `4px solid`, borderLeft: `4px solid` },
              { bottom: 12, right: 12, borderBottom: `4px solid`, borderRight: `4px solid` },
            ] as React.CSSProperties[]).map((s, i) => (
              <div
                key={i}
                className="absolute w-10 h-10 rounded-sm"
                style={{
                  ...s,
                  borderColor: isWrong ? RED_ACCENT : GREEN,
                }}
              />
            ))}
          </div>

          {/* Red pulse overlay when wrong */}
          {isWrong && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ animation: 'pulse-border 1s ease-in-out infinite' }}
            >
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ boxShadow: `inset 0 0 0 3px ${RED_ACCENT}` }}
              />
            </div>
          )}

          {/* Model loading overlay */}
          {!modelLoaded && !modelError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-3xl">
              <div className="text-white text-center">
                <div
                  className="w-12 h-12 rounded-full border-4 border-white/30 border-t-white animate-spin mx-auto mb-3"
                />
                <p className="text-sm font-medium">Loading AI model…</p>
              </div>
            </div>
          )}

          {/* Model error overlay */}
          {modelError && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-3xl">
              <div className="text-white text-center px-6">
                <p className="text-2xl mb-2">⚠️</p>
                <p className="font-semibold">Could not load AI model</p>
                <p className="text-sm text-white/70 mt-1">Please check your internet connection</p>
              </div>
            </div>
          )}

          {/* Debug overlay — live prediction confidence (bottom-left corner) */}
          {modelLoaded && debugPreds.length > 0 && (
            <div
              className="absolute bottom-2 left-2 rounded-lg px-2 py-1.5 pointer-events-none"
              style={{ background: 'rgba(0,0,0,0.55)' }}
            >
              {debugPreds.map(p => (
                <div key={p.className} className="flex items-center gap-2">
                  <span className="text-white/60" style={{ fontSize: 10 }}>{p.className}</span>
                  <span className="font-mono font-bold text-white" style={{ fontSize: 10 }}>
                    {(p.probability * 100).toFixed(1)}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Debug: list cameras button — visible in dev or ?debug=1 */}
        {isDebug && (
          <button
            onPointerDown={listCamerasAlert}
            className="px-4 py-2 rounded-xl text-xs font-medium border border-slate-300 text-slate-500 bg-white active:scale-95 transition-transform"
          >
            Debug: List Cameras
          </button>
        )}

        {/* Active camera label — always visible for on-device confirmation */}
        {activeCameraLabel ? (
          <p className="text-xs text-slate-400 text-center">
            Active camera: <span className="font-medium text-slate-500">{activeCameraLabel}</span>
          </p>
        ) : null}

        {/* Status message */}
        {isWrong ? (
          <div className="text-center max-w-sm">
            <p className="text-xl font-semibold" style={{ color: RED_ACCENT }}>
              No Graham's product detected
            </p>
            <p className="text-slate-500 mt-1">
              Please hold the product closer and face the logo toward the camera
            </p>
          </div>
        ) : (
          <p className="text-slate-500 text-lg text-center">
            Hold your <strong>Grahams Natural Baby Eczema Cream</strong> in front of the camera
          </p>
        )}

      </div>

      {/* Hidden canvas for frame capture */}
      <canvas ref={canvasRef} className="hidden" />

      <style>{`
        @keyframes pulse-border {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>

      <KioskFooter />
    </div>
  )
}

function KioskHeader() {
  return (
    <div className="flex items-center justify-between px-10 py-6 border-b" style={{ borderColor: '#E8F5E9' }}>
      <img src="/starhealth-logo.jpg" alt="StarHealth" className="h-12 w-auto object-contain" />
      <div className="px-5 py-2 rounded-full font-bold text-white" style={{ background: GREEN, fontSize: '1rem' }}>
        ♻️ Smart-Loop Return
      </div>
      <div style={{ width: 100 }} />
    </div>
  )
}

function KioskFooter() {
  return (
    <div className="px-10 py-4 text-center text-xs text-slate-400 border-t" style={{ borderColor: '#E8F5E9' }}>
      Glasshouse Station by StarHealth Singapore · Sustainable packaging programme
    </div>
  )
}
