import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Star, MessageCircle, UserPlus, ShoppingCart, Zap, ChevronRight, Minus, Plus, Share2, Heart, Store, Shield, Truck, Award } from 'lucide-react'

const SHOPEE_ORANGE = '#EE4D2D'
const NAVY = '#1B3A6B'

const products = [
  {
    id: 1,
    name: "Graham's Eczema & Psoriasis Cream 75g",
    price: 'SGD 38.90',
    badge: 'BEST SELLER',
    badgeExtra: 'FREE SHIPPING',
    rating: '4.9',
    sold: 127,
    gradient: 'from-[#1B3A6B] to-[#2d5a9e]',
    tags: ['TGA Listed', 'Steroid-Free'],
    accent: '#1B3A6B',
  },
  {
    id: 2,
    name: "Graham's Natural Baby Eczema Cream 75g",
    price: 'SGD 36.90',
    badge: 'TOP PICK',
    badgeExtra: 'FREE SHIPPING',
    rating: '4.9',
    sold: 89,
    gradient: 'from-[#0d7a6e] to-[#14b8a6]',
    tags: ['Safe from 2 Years', 'Baby Safe'],
    accent: '#0d7a6e',
  },
  {
    id: 3,
    name: "Graham's Rosacea Cream 50g",
    price: 'SGD 44.90',
    badge: 'FREE SHIPPING',
    badgeExtra: '',
    rating: '4.8',
    sold: 43,
    gradient: 'from-[#7c5c8a] to-[#a57bb5]',
    tags: ['Fragrance-Free', 'Clinically Tested'],
    accent: '#7c5c8a',
  },
  {
    id: 4,
    name: "Graham's Scalp Relief Shampoo 200ml",
    price: 'SGD 42.90',
    badge: 'FREE SHIPPING',
    badgeExtra: '',
    rating: '4.8',
    sold: 61,
    gradient: 'from-[#2d6a4f] to-[#40916c]',
    tags: ['Tea Tree', 'Manuka Honey'],
    accent: '#2d6a4f',
  },
  {
    id: 5,
    name: "Graham's Natural Sensitive Skin Lotion 250ml",
    price: 'SGD 35.90',
    badge: 'FREE SHIPPING',
    badgeExtra: '',
    rating: '4.7',
    sold: 38,
    gradient: 'from-[#8b7355] to-[#b5956a]',
    tags: ['Daily Use', 'All Skin Types'],
    accent: '#8b7355',
  },
]

const thumbnails = [
  { label: 'Front', gradient: 'from-[#1B3A6B] to-[#2d5a9e]', icon: '🧴' },
  { label: 'Ingredients', gradient: 'from-[#2d6a4f] to-[#52b788]', icon: '🌿' },
  { label: 'Before/After', gradient: 'from-[#7c5c8a] to-[#c77dff]', icon: '✨' },
  { label: 'TGA Cert', gradient: 'from-[#8b7355] to-[#e9c46a]', icon: '🏅' },
  { label: 'Baby Safe', gradient: 'from-[#0d7a6e] to-[#14b8a6]', icon: '👶' },
]

function StarRating({ rating, count }: { rating: string; count?: number }) {
  const r = parseFloat(rating)
  return (
    <span className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className="w-3 h-3"
          style={{
            fill: i <= Math.floor(r) ? SHOPEE_ORANGE : 'none',
            stroke: SHOPEE_ORANGE,
          }}
        />
      ))}
      <span className="text-xs font-semibold ml-0.5" style={{ color: SHOPEE_ORANGE }}>{rating}</span>
      {count && <span className="text-xs text-gray-400 ml-1">({count})</span>}
    </span>
  )
}

export default function Shopee() {
  const [activeTab, setActiveTab] = useState("Graham's Natural")
  const [selectedVariant, setSelectedVariant] = useState('75g')
  const [qty, setQty] = useState(1)
  const [selectedThumb, setSelectedThumb] = useState(0)
  const [wishlist, setWishlist] = useState(false)

  const tabs = ["Home", "All Products", "Graham's Natural", "Bath & Body", "OTC Medications", "Medical Supplies", "Supplements"]

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Mockup notice banner */}
      <div
        className="w-full text-white text-center py-2 px-4 text-xs font-medium"
        style={{ background: NAVY }}
      >
        📋 This is a strategic mockup — showing how StarHealth should present Graham's Natural Alternatives on Shopee
      </div>

      {/* ─────────────── SECTION 1: STORE PAGE ─────────────── */}

      {/* Shopee top bar */}
      <div style={{ background: SHOPEE_ORANGE }}>
        <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="text-white font-bold text-2xl tracking-tight select-none">shopee</span>
            <span className="text-white/60 text-sm hidden md:block">|</span>
            <span className="text-white/80 text-sm hidden md:block">Shop Responsibly</span>
          </div>
          <div className="flex items-center gap-4 text-white/80 text-xs">
            <span className="cursor-pointer hover:text-white">Seller Centre</span>
            <span>|</span>
            <span className="cursor-pointer hover:text-white">Help</span>
            <span>|</span>
            <span className="cursor-pointer hover:text-white">Download</span>
          </div>
        </div>
      </div>

      {/* Store profile */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Logo + name */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-100 bg-gray-50 flex items-center justify-center shrink-0">
                <img src="/starhealth-logo.jpg" alt="StarHealth" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <p className="font-semibold text-gray-800 text-sm">Starhealth Pte Ltd (Mom Essentials)</p>
                <p className="text-xs text-gray-400 mt-0.5">Active 2 days ago</p>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 sm:ml-4">
              <button
                className="flex items-center gap-1.5 px-4 py-2 rounded border text-xs font-semibold transition-colors"
                style={{ borderColor: SHOPEE_ORANGE, color: SHOPEE_ORANGE }}
              >
                <UserPlus className="w-3 h-3" /> Follow
              </button>
              <button
                className="flex items-center gap-1.5 px-4 py-2 rounded border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50"
              >
                <MessageCircle className="w-3 h-3" /> Chat
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-x-6 gap-y-1 sm:ml-auto">
              {[
                { label: 'Products', value: '26' },
                { label: 'Followers', value: '211' },
                { label: 'Rating', value: '4.9 ★ (1.2k)' },
                { label: 'Joined', value: '8 Years Ago' },
              ].map(({ label, value }) => (
                <div key={label} className="text-center">
                  <p className="text-xs text-gray-400">{label}</p>
                  <p className="text-sm font-semibold" style={{ color: SHOPEE_ORANGE }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Nav tabs */}
          <div className="flex gap-1 mt-5 border-b border-gray-100 overflow-x-auto pb-0 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="whitespace-nowrap px-4 py-2.5 text-xs font-medium border-b-2 transition-colors shrink-0"
                style={{
                  borderColor: activeTab === tab ? SHOPEE_ORANGE : 'transparent',
                  color: activeTab === tab ? SHOPEE_ORANGE : '#6b7280',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Featured banner */}
      <div className="max-w-6xl mx-auto px-4 mt-4">
        <div
          className="rounded-xl overflow-hidden flex flex-col md:flex-row items-center justify-between px-8 py-8 gap-6"
          style={{ background: `linear-gradient(135deg, ${NAVY} 0%, #2d5a9e 60%, #1a4a8a 100%)` }}
        >
          {/* Left text */}
          <div className="text-white flex-1">
            <p className="text-blue-300 text-xs font-semibold uppercase tracking-widest mb-2">StarHealth Singapore · Graham's Natural</p>
            <h2 className="font-bold leading-tight mb-3" style={{ fontSize: '1.9rem' }}>
              Singapore's Trusted<br />Eczema Relief
            </h2>
            <p className="text-blue-200 mb-5 text-sm">TGA Listed · Steroid-Free · Safe from 2 Years Old</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {['✓ TGA Listed', '✓ No Steroids', '✓ Baby Safe'].map((b) => (
                <span
                  key={b}
                  className="px-3 py-1 rounded-full text-xs font-semibold text-white border border-white/30"
                  style={{ background: 'rgba(255,255,255,0.12)' }}
                >
                  {b}
                </span>
              ))}
            </div>
            <button
              className="px-6 py-2.5 rounded-lg font-bold text-white text-sm transition-opacity hover:opacity-90"
              style={{ background: SHOPEE_ORANGE }}
            >
              Shop Now →
            </button>
          </div>

          {/* Right — product stack visualisation */}
          <div className="hidden md:flex items-end gap-2">
            {['from-blue-100 to-blue-200', 'from-blue-200 to-blue-300', 'from-blue-50 to-blue-100'].map((g, i) => (
              <div
                key={i}
                className={`rounded-xl bg-gradient-to-b ${g} flex flex-col items-center justify-end p-3 text-center`}
                style={{
                  width: 80,
                  height: [100, 120, 90][i],
                  marginBottom: [0, 12, 0][i],
                  opacity: 0.92,
                }}
              >
                <span className="text-2xl">🧴</span>
                <span className="text-[9px] text-blue-700 font-semibold mt-1 leading-tight">Graham's</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bundle deal */}
      <div className="max-w-6xl mx-auto px-4 mt-6">
        <div className="bg-white rounded-xl border border-orange-100 shadow-sm overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-3 border-b border-orange-50" style={{ background: '#fff8f6' }}>
            <span
              className="px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: SHOPEE_ORANGE }}
            >
              BUNDLE DEAL
            </span>
            <span className="text-sm font-semibold text-gray-700">Eczema Starter Kit — Best Value</span>
            <span
              className="ml-auto px-2.5 py-1 rounded text-xs font-bold text-white"
              style={{ background: '#C8102E' }}
            >
              SAVE SGD 16.80
            </span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 p-5">
            {/* Bundle items */}
            <div className="flex items-center gap-2 flex-1 flex-wrap">
              {[
                { name: "Eczema Cream 75g", price: 'SGD 38.90', g: 'from-[#1B3A6B] to-[#2d5a9e]' },
                { name: "Sensitive Lotion 250ml", price: 'SGD 35.90', g: 'from-[#8b7355] to-[#b5956a]' },
                { name: "Baby Cream 75g", price: 'SGD 36.90', g: 'from-[#0d7a6e] to-[#14b8a6]' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-1">
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${item.g} flex items-center justify-center text-xl shrink-0`}>
                    🧴
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-700 leading-tight w-24">{item.name}</p>
                    <p className="text-xs text-gray-400">{item.price}</p>
                  </div>
                  {i < 2 && <span className="text-gray-300 text-lg mx-1">+</span>}
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="flex flex-col items-end gap-2 shrink-0">
              <p className="text-xs text-gray-400 line-through">Individual total: SGD 111.70</p>
              <p className="font-bold" style={{ color: SHOPEE_ORANGE, fontSize: '1.8rem' }}>SGD 94.90</p>
              <button
                className="px-6 py-2.5 rounded-lg font-bold text-white text-sm transition-opacity hover:opacity-90"
                style={{ background: SHOPEE_ORANGE }}
              >
                Add Bundle to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-6xl mx-auto px-4 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-800 text-base">Graham's Natural Alternatives</h2>
          <span className="text-xs" style={{ color: SHOPEE_ORANGE }}>See all →</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              {/* Image */}
              <div className={`relative h-40 bg-gradient-to-br ${p.gradient} flex items-center justify-center`}>
                <span className="text-5xl group-hover:scale-110 transition-transform">🧴</span>
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <span
                    className="px-1.5 py-0.5 rounded text-white text-[10px] font-bold"
                    style={{ background: p.id === 1 ? SHOPEE_ORANGE : p.id === 2 ? '#2d6a4f' : SHOPEE_ORANGE }}
                  >
                    {p.badge}
                  </span>
                </div>
                {p.badgeExtra && (
                  <div className="absolute bottom-2 left-2">
                    <span className="px-1.5 py-0.5 rounded bg-black/40 text-white text-[9px] font-semibold">
                      {p.badgeExtra}
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-3">
                <p className="text-xs text-gray-700 font-medium line-clamp-2 leading-snug mb-2">{p.name}</p>
                <p className="font-bold text-sm mb-1" style={{ color: SHOPEE_ORANGE }}>{p.price}</p>
                <div className="flex items-center gap-1 mb-2">
                  <StarRating rating={p.rating} />
                  <span className="text-gray-400 text-[10px] ml-1">{p.sold} sold</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 text-[9px] font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────── SECTION 2: PRODUCT LISTING ─────────────── */}

      <div className="max-w-6xl mx-auto px-4 mt-10 mb-6">
        <div className="h-px bg-gray-200" />
      </div>

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 mb-4">
        <div className="flex items-center gap-1 text-xs text-gray-400 flex-wrap">
          {['Shopee', 'Health & Beauty', 'Skin Care', 'Eczema Care', "Graham's Eczema & Psoriasis Cream"].map((crumb, i, arr) => (
            <span key={crumb} className="flex items-center gap-1">
              <span className={i === arr.length - 1 ? 'text-gray-600 font-medium' : 'hover:text-orange-500 cursor-pointer'}>
                {crumb}
              </span>
              {i < arr.length - 1 && <ChevronRight className="w-3 h-3" />}
            </span>
          ))}
        </div>
      </div>

      {/* Product listing */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="flex flex-col md:flex-row gap-0">
            {/* ── Left: Image gallery ── */}
            <div className="md:w-96 shrink-0 p-5 border-r border-gray-100">
              {/* Main image */}
              <div
                className={`relative w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br ${thumbnails[selectedThumb].gradient} flex flex-col items-center justify-center mb-3 cursor-zoom-in`}
              >
                <span className="text-7xl">{thumbnails[selectedThumb].icon}</span>
                <p className="text-white/80 font-bold text-lg mt-2 tracking-wide">Graham's Natural</p>
                <p className="text-white/60 text-xs mt-1">{thumbnails[selectedThumb].label}</p>

                {/* Wishlist + Share */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button
                    onClick={() => setWishlist(!wishlist)}
                    className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm"
                  >
                    <Heart className="w-4 h-4" style={{ fill: wishlist ? SHOPEE_ORANGE : 'none', stroke: SHOPEE_ORANGE }} />
                  </button>
                  <button className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-sm">
                    <Share2 className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2">
                {thumbnails.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedThumb(i)}
                    className={`flex-1 aspect-square rounded-lg overflow-hidden bg-gradient-to-br ${t.gradient} flex items-center justify-center transition-all`}
                    style={{
                      border: selectedThumb === i ? `2px solid ${SHOPEE_ORANGE}` : '2px solid transparent',
                    }}
                  >
                    <span className="text-base">{t.icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── Right: Product details ── */}
            <div className="flex-1 p-5 md:p-7">
              {/* Limited time deal */}
              <span
                className="inline-block px-2.5 py-1 rounded text-white text-xs font-bold mb-3"
                style={{ background: '#C8102E' }}
              >
                🔥 Limited Time Deal
              </span>

              {/* Title */}
              <h1 className="text-gray-800 font-semibold text-sm md:text-base leading-snug mb-3">
                Graham's Natural Eczema &amp; Psoriasis Cream 75g | TGA Listed Steroid-Free Relief | Safe from 2 Years Old | Singapore
              </h1>

              {/* Rating row */}
              <div className="flex items-center gap-3 flex-wrap mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-1">
                  <span className="text-sm font-bold underline" style={{ color: SHOPEE_ORANGE }}>4.9</span>
                  <StarRating rating="4.9" />
                </div>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-500"><span className="font-semibold text-gray-700 underline">127</span> Ratings</span>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-500"><span className="font-semibold text-gray-700">234</span> Sold</span>
                <div className="ml-auto flex gap-2">
                  <button className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                    <Heart className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                  <button className="w-7 h-7 rounded border border-gray-200 flex items-center justify-center hover:bg-gray-50">
                    <Share2 className="w-3.5 h-3.5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Price */}
              <div
                className="flex items-end gap-3 px-4 py-4 rounded-xl mb-5"
                style={{ background: '#fff8f6' }}
              >
                <span className="text-gray-400 text-sm line-through">SGD 45.00</span>
                <span className="font-bold" style={{ color: SHOPEE_ORANGE, fontSize: '2rem' }}>SGD 38.90</span>
                <span
                  className="px-2 py-0.5 rounded text-white text-xs font-bold self-center"
                  style={{ background: SHOPEE_ORANGE }}
                >
                  -14%
                </span>
              </div>

              {/* Shipping */}
              <div className="flex items-center gap-2 mb-5 text-xs text-gray-600">
                <Truck className="w-4 h-4 text-gray-400" />
                <span>Free Shipping</span>
                <span className="text-gray-300 mx-1">|</span>
                <span className="font-medium text-gray-700">Estimated Delivery: 3–5 Business Days</span>
              </div>

              {/* Variation */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-gray-600 mb-2">Variation</p>
                <div className="flex gap-2">
                  {[{ size: '75g', price: 'SGD 38.90' }, { size: '120g', price: 'SGD 54.90' }].map((v) => (
                    <button
                      key={v.size}
                      onClick={() => setSelectedVariant(v.size)}
                      className="flex flex-col items-start px-3 py-2 rounded-lg border text-xs transition-all"
                      style={{
                        borderColor: selectedVariant === v.size ? SHOPEE_ORANGE : '#e5e7eb',
                        background: selectedVariant === v.size ? '#fff8f6' : 'white',
                        color: selectedVariant === v.size ? SHOPEE_ORANGE : '#6b7280',
                      }}
                    >
                      <span className="font-semibold">{v.size}</span>
                      <span className={selectedVariant === v.size ? 'font-bold' : ''}>{v.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-gray-600 mb-2">Quantity</p>
                <div className="flex items-center gap-0 border border-gray-200 rounded-lg w-fit overflow-hidden">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 border-r border-gray-200 text-gray-600"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold text-gray-800">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 border-l border-gray-200 text-gray-600"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-xs text-gray-400 mt-1">268 pieces available</p>
              </div>

              {/* CTA buttons */}
              <div className="flex gap-3 mb-7">
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border font-semibold text-sm transition-colors hover:bg-orange-50"
                  style={{ borderColor: SHOPEE_ORANGE, color: SHOPEE_ORANGE }}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm text-white transition-opacity hover:opacity-90"
                  style={{ background: SHOPEE_ORANGE }}
                >
                  <Zap className="w-4 h-4" />
                  Buy Now
                </button>
              </div>

              {/* Key highlights */}
              <div className="rounded-xl border border-gray-100 p-4 mb-5">
                <p className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Product Highlights</p>
                <ul className="space-y-2">
                  {[
                    { icon: <Award className="w-3.5 h-3.5 shrink-0" />, label: 'TGA Listed', desc: "Registered with Australia's Therapeutic Goods Administration" },
                    { icon: <Shield className="w-3.5 h-3.5 shrink-0" />, label: 'Steroid-Free', desc: 'No corticosteroids, safe for long-term daily use' },
                    { icon: '👶', label: 'Baby Safe', desc: 'Suitable from 2 years old, gentle on infant skin' },
                    { icon: '🌿', label: 'Natural Ingredients', desc: 'Oatmeal extract, jojoba oil, manuka honey' },
                    { icon: <Truck className="w-3.5 h-3.5 shrink-0" />, label: 'Free Shipping', desc: 'On all orders above SGD 20' },
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <span style={{ color: SHOPEE_ORANGE, marginTop: 1 }}>
                        {typeof item.icon === 'string' ? item.icon : item.icon}
                      </span>
                      <span>
                        <span className="font-semibold text-gray-800">{item.label}</span>
                        {' — '}
                        {item.desc}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Seller box */}
              <div className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-100 bg-gray-50 flex items-center justify-center shrink-0">
                    <img src="/starhealth-logo.jpg" alt="StarHealth" className="w-9 h-9 object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-gray-800 truncate">Starhealth Pte Ltd (Mom Essentials)</p>
                    <div className="flex items-center flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                      <span className="text-[10px] text-gray-400">⭐ 4.9 · 1.2k ratings</span>
                      <span className="text-[10px] text-gray-400">Response rate 57%</span>
                      <span className="text-[10px] text-gray-400">211 followers</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded border text-xs font-semibold transition-colors hover:bg-orange-50"
                    style={{ borderColor: SHOPEE_ORANGE, color: SHOPEE_ORANGE }}
                  >
                    <MessageCircle className="w-3 h-3" /> Chat Now
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded border border-gray-200 text-gray-600 text-xs font-semibold hover:bg-gray-50">
                    <Store className="w-3 h-3" /> View Shop
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back to app */}
      <div className="max-w-6xl mx-auto px-4 pb-10 text-center">
        <Link
          to="/"
          className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
        >
          ← Back to Skin-Sync
        </Link>
      </div>
    </div>
  )
}
