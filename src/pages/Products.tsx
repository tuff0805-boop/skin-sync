import { useState } from 'react'
import { Link } from 'react-router-dom'

const NAVY = '#1B3A6B'
const RED = '#C8102E'
const LIGHT = '#EEF2F8'
const GREEN = '#16A34A'

interface Product {
  id: string
  name: string
  size: string
  price: string
  tag: string
  category: string[]
  description: string
  url: string
  image: string
}

const PRODUCTS: Product[] = [
  {
    id: 'baby-cream',
    name: 'Grahams Natural Baby Eczema Cream',
    size: '75g',
    price: 'SGD 30.15',
    tag: 'Babies & young children',
    category: ['all', 'baby'],
    description: 'Steroid-free, TGA-listed, and safe from 2 years old — gentle daily relief for babies with eczema.',
    url: 'https://www.starhealth.com.sg/grahams-natural-baby-eczema-cream-75g.html',
    image: 'https://www.starhealth.com.sg/pub/media/catalog/product/cache/13d9a853d901ad00ad58e8df6fa957c3/b/a/baby_eczema_cream_75g.jpg',
  },
  {
    id: 'baby-oil',
    name: 'Grahams Natural Baby Eczema Body & Bath Oil',
    size: '100ml',
    price: 'SGD 30.15',
    tag: 'Bath time eczema relief',
    category: ['all', 'baby'],
    description: 'Soothes and moisturises during bath time — ideal as a daily complement to the Baby Eczema Cream.',
    url: 'https://www.starhealth.com.sg/grahams-natural-baby-eczema-body-bath-oil-100ml.html',
    image: 'https://www.starhealth.com.sg/pub/media/catalog/product/cache/13d9a853d901ad00ad58e8df6fa957c3/b/a/baby_eczema_bath_oil_100ml.jpg',
  },
  {
    id: 'c-cream',
    name: 'Grahams Natural Alternatives C+ Cream',
    size: '50g',
    price: 'SGD 30.15',
    tag: 'Adults & teens with eczema',
    category: ['all', 'adult'],
    description: 'A stronger formulation for chronic eczema and dermatitis in adults and older children.',
    url: 'https://www.starhealth.com.sg/grahams-c-cream-eczema-dermatitis-relief-50g.html',
    image: 'https://www.starhealth.com.sg/pub/media/catalog/product/cache/13d9a853d901ad00ad58e8df6fa957c3/c/_/c_cream_eczema_50g.jpg',
  },
  {
    id: 'face-cream',
    name: 'Grahams Natural Alternatives Face & Eyelid Eczema Cream',
    size: '50g',
    price: 'SGD 30.15',
    tag: 'Facial eczema',
    category: ['all', 'facial'],
    description: 'Gentle enough for the delicate eye area — specifically designed for facial eczema where other creams are too harsh.',
    url: 'https://www.starhealth.com.sg/grahams-natural-face-eyelid-eczema-cream-50g.html',
    image: 'https://www.starhealth.com.sg/pub/media/catalog/product/cache/13d9a853d901ad00ad58e8df6fa957c3/f/a/face_eyelid_eczema_cream_50g.jpg',
  },
  {
    id: 'rosacea-cream',
    name: 'Grahams Natural Alternatives Rosacea Cream',
    size: '75g',
    price: 'SGD 36.15',
    tag: 'Rosacea & facial redness',
    category: ['all', 'facial', 'rosacea'],
    description: 'Targets rosacea and persistent facial redness — a distinct condition that needs its own dedicated formula.',
    url: 'https://www.starhealth.com.sg/grahams-rosacea-cream-75g.html',
    image: 'https://www.starhealth.com.sg/pub/media/catalog/product/cache/13d9a853d901ad00ad58e8df6fa957c3/r/o/rosacea_cream_75g.jpg',
  },
  {
    id: 'scalp-shampoo',
    name: 'Grahams Natural Alternatives Scalp Relief Shampoo',
    size: '250ml',
    price: 'SGD 26.50',
    tag: 'Scalp eczema & itchy scalp',
    category: ['all', 'scalp'],
    description: 'Relieves scalp eczema, dandruff, and persistent itchiness — the only Graham\'s product for hair and scalp.',
    url: 'https://www.starhealth.com.sg/grahams-natural-scalp-relief-shampoo-250ml.html',
    image: 'https://www.starhealth.com.sg/pub/media/catalog/product/cache/13d9a853d901ad00ad58e8df6fa957c3/s/c/scalp_relief_shampoo_250ml.jpg',
  },
]

const FILTERS = [
  { id: 'all', label: 'All Products' },
  { id: 'baby', label: 'Baby & Children' },
  { id: 'adult', label: 'Adult Eczema' },
  { id: 'facial', label: 'Facial Care' },
  { id: 'scalp', label: 'Scalp Care' },
  { id: 'rosacea', label: 'Rosacea' },
]

function ProductCard({ product }: { product: Product }) {
  const [imgErr, setImgErr] = useState(false)

  return (
    <div
      className="bg-white rounded-2xl border flex flex-col overflow-hidden transition-shadow hover:shadow-md"
      style={{ borderColor: '#E2E8F0' }}
    >
      {/* Image */}
      <div
        className="flex items-center justify-center"
        style={{ height: 200, background: '#F8FAFF' }}
      >
        {!imgErr ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgErr(true)}
            className="object-contain p-4"
            style={{ maxHeight: '100%', maxWidth: '100%' }}
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-300">
            <span style={{ fontSize: '3rem' }}>🧴</span>
            <span className="text-xs">Image coming soon</span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Tag */}
        <span
          className="self-start px-3 py-1 rounded-full text-white text-xs font-semibold"
          style={{ background: NAVY }}
        >
          Best for: {product.tag}
        </span>

        {/* Name */}
        <h3 className="font-bold leading-snug" style={{ color: '#1A1A2E', fontSize: '1rem' }}>
          {product.name}
        </h3>

        {/* Size + Price */}
        <div className="flex items-center justify-between">
          <span className="text-slate-400 text-sm">{product.size}</span>
          <span className="font-bold text-lg" style={{ color: NAVY }}>{product.price}</span>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Buy button */}
        <a
          href={product.url}
          className="block w-full text-center py-3 rounded-xl text-white font-bold transition-opacity hover:opacity-90 active:scale-95"
          style={{ background: GREEN, fontSize: '0.95rem' }}
        >
          Buy on StarHealth →
        </a>

        {/* Quiz nudge */}
        <Link
          to="/quiz"
          className="text-center text-sm text-slate-400 hover:text-slate-600 transition-colors"
        >
          Not sure? Take the quiz →
        </Link>
      </div>
    </div>
  )
}

export default function Products() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = PRODUCTS.filter(p => p.category.includes(activeFilter))

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero / dual-path banner */}
      <section className="bg-white border-b" style={{ borderColor: '#EEF2F8' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold mb-3" style={{ color: NAVY }}>
              Shop Graham's Natural Alternatives
            </h1>
            <p className="text-slate-500 text-lg">
              Available exclusively at StarHealth Singapore · Steroid-free · TGA Listed
            </p>
          </div>

          {/* Dual-path cards */}
          <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <div
              className="rounded-2xl p-6 flex flex-col items-center text-center gap-4 border-2"
              style={{ background: '#FFF8F5', borderColor: '#FECACA' }}
            >
              <div className="text-3xl">🤔</div>
              <div>
                <p className="font-bold text-lg" style={{ color: '#1A1A2E' }}>
                  Not sure which product is right for you?
                </p>
                <p className="text-slate-500 text-sm mt-1">
                  Our 2-minute quiz matches your skin concerns to the right product.
                </p>
              </div>
              <Link
                to="/quiz"
                className="px-6 py-3 rounded-xl text-white font-bold transition-opacity hover:opacity-90"
                style={{ background: RED }}
              >
                Take the Free Skin Quiz →
              </Link>
            </div>

            <div
              className="rounded-2xl p-6 flex flex-col items-center text-center gap-4 border-2"
              style={{ background: LIGHT, borderColor: '#C7D7F0' }}
            >
              <div className="text-3xl">✅</div>
              <div>
                <p className="font-bold text-lg" style={{ color: NAVY }}>
                  Know what you need?
                </p>
                <p className="text-slate-500 text-sm mt-1">
                  Browse all 6 Graham's products below and buy directly on StarHealth.
                </p>
              </div>
              <div className="flex items-center gap-2 text-slate-400 font-medium text-sm">
                <span>Scroll down to browse</span>
                <span className="text-xl">↓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter row */}
      <section className="sticky top-16 z-30 bg-white border-b shadow-sm" style={{ borderColor: '#EEF2F8' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className="flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all"
              style={{
                background: activeFilter === f.id ? NAVY : '#F1F5F9',
                color: activeFilter === f.id ? 'white' : '#475569',
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Product grid */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-400">
            <p className="text-lg">No products in this category yet.</p>
          </div>
        )}
      </section>

      {/* Bundle section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div
          className="rounded-3xl p-8 border-2"
          style={{ background: LIGHT, borderColor: '#C7D7F0' }}
        >
          <div className="text-center mb-6">
            <span
              className="inline-block px-4 py-1 rounded-full text-white text-sm font-bold mb-3"
              style={{ background: NAVY }}
            >
              Recommended Bundle
            </span>
            <h2 className="text-2xl font-bold" style={{ color: NAVY }}>
              The Complete Baby Eczema Routine
            </h2>
            <p className="text-slate-500 mt-2">
              Cream for daily application, oil for bath time. Used together for best results.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            {/* Baby cream mini */}
            <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm flex-1 max-w-xs">
              <span style={{ fontSize: '2.5rem' }}>🧴</span>
              <div>
                <p className="font-bold text-sm" style={{ color: NAVY }}>Baby Eczema Cream</p>
                <p className="text-slate-400 text-xs">75g · SGD 30.15</p>
              </div>
            </div>

            <div className="text-3xl font-bold text-slate-300 select-none">+</div>

            {/* Bath oil mini */}
            <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm flex-1 max-w-xs">
              <span style={{ fontSize: '2.5rem' }}>🛁</span>
              <div>
                <p className="font-bold text-sm" style={{ color: NAVY }}>Baby Eczema Bath Oil</p>
                <p className="text-slate-400 text-xs">100ml · SGD 30.15</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-2xl font-bold mb-4" style={{ color: NAVY }}>SGD 60.30 for both</p>
            <a
              href="https://www.starhealth.com.sg"
              className="inline-block px-8 py-4 rounded-2xl text-white font-bold text-lg transition-opacity hover:opacity-90"
              style={{ background: GREEN }}
            >
              Shop Bundle on StarHealth →
            </a>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        className="border-t"
        style={{ background: '#1A1A2E', borderColor: '#1A1A2E' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 text-center">
          <p className="text-slate-300 text-lg mb-2">Still not sure which product is right for you?</p>
          <h2 className="text-3xl font-bold text-white mb-6">
            Our free quiz matches your skin — in 2 minutes.
          </h2>
          <Link
            to="/quiz"
            className="inline-block px-10 py-4 rounded-2xl text-white font-bold text-lg transition-opacity hover:opacity-90"
            style={{ background: RED }}
          >
            Take the Free 2-Minute Skin Assessment →
          </Link>
        </div>
      </section>
    </div>
  )
}
