'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getProductById } from '@/lib/products';
import { useStore } from '@/lib/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const MOQ_OPTIONS = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000];

type OfferId = 'discount10' | 'bogo' | 'bulk20';

const OFFERS: { id: OfferId; tag: string; title: string; subtitle: string; badge: string; color: string; tagColor: string }[] = [
  {
    id: 'discount10',
    tag: 'FLAT 10% OFF',
    title: '10% Instant Discount',
    subtitle: 'Get 10% off on the total order amount. Applied at checkout automatically.',
    badge: '🎉 Popular',
    color: 'from-blue-500 to-blue-500',
    tagColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: 'bogo',
    tag: 'BUY 1 GET 1',
    title: 'Buy One Get One Free',
    subtitle: 'Double your order quantity at no extra cost. Get 2× the products for the same price.',
    badge: '🔥 Best Value',
    color: 'from-pink-500 to-rose-500',
    tagColor: 'bg-pink-100 text-pink-700',
  },
  {
    id: 'bulk20',
    tag: 'BULK DEAL',
    title: '20% Off on Bulk Orders',
    subtitle: 'Ordering 500 pcs or more? Unlock a flat 20% off on your entire order.',
    badge: '📦 Bulk Saver',
    color: 'from-emerald-500 to-teal-500',
    tagColor: 'bg-emerald-100 text-emerald-700',
  },
];

export default function ProductDetailClient({ id }: { id: number }) {
  const product = getProductById(id);

  const { addToCart, addToCartFull, toggleWishlist, isWishlisted } = useStore();
  const router = useRouter();
  const wishlisted = product ? isWishlisted(product.id) : false;

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');
  const [selectedQty, setSelectedQty] = useState<number>(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showOffersModal, setShowOffersModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<OfferId | null>(null);

  const totalPrice = useMemo(() => {
    if (!product || !selectedQty) return null;
    return String(product.price * selectedQty);
  }, [product, selectedQty]);

  const offerPrice = useMemo(() => {
    if (!product || !selectedQty) return null;
    const base = product.price * selectedQty;
    if (selectedOffer === 'discount10') return String(Math.round(base * 0.9));
    if (selectedOffer === 'bogo') return String(base);
    if (selectedOffer === 'bulk20') return selectedQty >= 500 ? String(Math.round(base * 0.8)) : String(base);
    return String(base);
  }, [product, selectedQty, selectedOffer]);

  const offerQty = selectedOffer === 'bogo' ? selectedQty * 2 : selectedQty;

  const handlePlaceOrder = (qty: number, price: string, offerTitle: string | null) => {
    addToCartFull({
      id: product!.id,
      qty,
      size: selectedSize,
      material: selectedMaterial,
      unitPrice: product!.price,
      originalUnitPrice: product!.originalPrice,
      pricePaid: parseFloat(price),
      offerTitle,
    });
    setShowOffersModal(false);
    router.push('/cart');
  };

  const savingsAmount = product ? (product.originalPrice - product.price) : 0;

  if (!product) {
    return (
      <main>
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h1>
          <Link href="/" className="text-blue-600 hover:underline font-semibold">← Back to Home</Link>
        </div>
        <Footer />
      </main>
    );
  }

  const allSelected = selectedSize && selectedMaterial && selectedQty > 0;

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-sm flex-wrap">
          <Link href="/" className="text-blue-600 hover:underline font-medium">Home</Link>
          <span className="text-gray-400">/</span>
          <Link href="/" className="text-blue-600 hover:underline font-medium">Categories</Link>
          <span className="text-gray-400">/</span>
          <span className="text-blue-600 font-semibold uppercase">{product.category}</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500">{product.name}</span>
        </nav>

        {/* Product top name + price */}
        <div className="mt-3 mb-4">
          <h2 className="text-base font-semibold text-gray-800">{product.name}</h2>
          <p className="text-sm text-gray-500">₹{product.price} / 1pcs</p>
        </div>
      </div>

      {/* Main Detail Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* Left: Images */}
          <div className="flex gap-4">
            {/* Thumbnails */}
            <div className="flex flex-col gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center border-2 transition-all duration-200 ${
                    selectedImage === i ? 'border-blue-500 shadow-md' : 'border-transparent hover:border-blue-300'
                  }`}
                >
                  <img src={img} alt={`thumb-${i}`} className="w-12 h-12 object-contain" />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 bg-blue-50 rounded-2xl p-8 flex items-center justify-center min-h-[380px] relative">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="max-h-64 object-contain"
              />
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col gap-5">

            {/* 🔥 Urgency Badge */}
            <div className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-rose-50 border border-orange-200 rounded-2xl px-4 py-3">
              <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 flex items-center justify-center shadow-sm">
                <span className="text-base leading-none">🔥</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-800">
                  <span className="text-rose-600">90 people</span> ordered this in the last 1 hr!
                </p>
                <p className="text-xs text-gray-500 mt-0.5">High demand — order soon to avoid stockout</p>
              </div>
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{product.name}</h1>

            {/* MRP & Price */}
            <div>
              <p className="text-sm text-gray-500">
                M.R.P.:{' '}
                <span className="line-through text-gray-400">₹{product.originalPrice}</span>
              </p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-3xl font-bold text-blue-500">₹{product.price}</span>
                <span className="text-sm font-semibold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full">
                  ₹{savingsAmount} OFF
                </span>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < product.rating ? 'text-blue-500' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-500">({product.ratingCount} reviews)</span>
            </div>

            <hr className="border-gray-100" />

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 8h16M4 16h16" />
                </svg>
                Size
              </h3>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden w-fit shadow-sm">
                <div className="px-6 py-3 min-w-[120px] text-center border-r border-gray-200 bg-white">
                  <span className="text-base font-bold text-gray-800">
                    {selectedSize || <span className="text-gray-400 font-normal text-sm">Select</span>}
                  </span>
                </div>
                <div className="flex flex-col border-gray-100">
                  <button
                    onClick={() => {
                      const idx = product.sizes.indexOf(selectedSize);
                      setSelectedSize(product.sizes[idx <= 0 ? product.sizes.length - 1 : idx - 1]);
                    }}
                    className="px-3 py-1.5 hover:bg-blue-50 transition-colors border-b border-gray-200 flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      const idx = product.sizes.indexOf(selectedSize);
                      setSelectedSize(product.sizes[(idx + 1) % product.sizes.length]);
                    }}
                    className="px-3 py-1.5 hover:bg-blue-50 transition-colors flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              {/* All options as small tabs below */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                      selectedSize === size
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-500'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Filter – spinner style */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
                </svg>
                Material
              </h3>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden w-fit shadow-sm">
                <div className="px-6 py-3 min-w-[140px] text-center border-r border-gray-200 bg-white">
                  <span className="text-base font-bold text-gray-800">
                    {selectedMaterial || <span className="text-gray-400 font-normal text-sm">Select</span>}
                  </span>
                </div>
                <div className="flex flex-col">
                  <button
                    onClick={() => {
                      const idx = product.materials.indexOf(selectedMaterial);
                      setSelectedMaterial(product.materials[idx <= 0 ? product.materials.length - 1 : idx - 1]);
                    }}
                    className="px-3 py-1.5 hover:bg-blue-50 transition-colors border-b border-gray-200 flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      const idx = product.materials.indexOf(selectedMaterial);
                      setSelectedMaterial(product.materials[(idx + 1) % product.materials.length]);
                    }}
                    className="px-3 py-1.5 hover:bg-blue-50 transition-colors flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              </div>
              {/* All options as small tabs below */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                {product.materials.map((mat) => (
                  <button
                    key={mat}
                    onClick={() => setSelectedMaterial(mat)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all duration-150 ${
                      selectedMaterial === mat
                        ? 'bg-blue-500 text-white border-blue-500'
                        : 'bg-white text-gray-500 border-gray-200 hover:border-blue-300 hover:text-blue-500'
                    }`}
                  >
                    {mat}
                  </button>
                ))}
              </div>
            </div>

            {/* Minimum Order Quantity */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-1.5">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
                Minimum Order Quantity
              </h3>
              {/* Stepper */}
              <div className="flex items-center gap-3 mb-4">
                <button
                  onClick={() => setSelectedQty(selectedQty <= 100 ? 0 : selectedQty - 100)}
                  disabled={selectedQty <= 0}
                  className="w-11 h-11 rounded-xl border-2 border-blue-200 flex items-center justify-center text-blue-600 font-bold text-xl hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                >
                  −
                </button>
                <div className="flex-1 bg-blue-50 border-2 border-blue-200 rounded-xl px-4 py-2.5 text-center">
                  <span className="text-xl font-extrabold text-blue-600">{selectedQty > 0 ? selectedQty : '—'}</span>
                  {selectedQty > 0 && <span className="text-sm text-gray-500 ml-1.5">pcs</span>}
                </div>
                <button
                  onClick={() => setSelectedQty(selectedQty === 0 ? 100 : Math.min(1000, selectedQty + 100))}
                  disabled={selectedQty >= 1000}
                  className="w-11 h-11 rounded-xl border-2 border-blue-200 flex items-center justify-center text-blue-600 font-bold text-xl hover:bg-blue-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
                >
                  +
                </button>
              </div>
              {/* Quick-select pills */}
              <div className="flex flex-wrap gap-1.5">
                {MOQ_OPTIONS.map((qty) => (
                  <button
                    key={qty}
                    onClick={() => setSelectedQty(qty)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all duration-200 ${
                      selectedQty === qty
                        ? 'bg-blue-500 text-white border-blue-500 shadow-sm'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                    }`}
                  >
                    {qty}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Calculation */}
            {allSelected && totalPrice && (
              <div className="bg-gradient-to-r from-blue-50 to-blue-50 border border-blue-200 rounded-2xl p-4">
                <p className="text-sm font-semibold text-gray-600 mb-2">Price Breakdown</p>
                <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
                  <span className="font-medium">{selectedQty} pcs</span>
                  <span className="text-gray-400">×</span>
                  <span className="font-medium">₹{product.price}</span>
                  <span className="text-gray-400">=</span>
                  <span className="text-2xl font-extrabold text-blue-500">₹{totalPrice}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">Size: {selectedSize} · Material: {selectedMaterial}</p>
              </div>
            )}

            {!allSelected && (
              <p className="text-xs text-blue-600 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
                ⚠️ Select size, material and quantity to see total price
              </p>
            )}

            <hr className="border-gray-100" />

            {/* Action Buttons */}
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => {
                  if (allSelected) {
                    setSelectedOffer(null);
                    setShowOffersModal(true);
                  } else {
                    addToCart(product.id, selectedQty > 0 ? selectedQty : 1);
                  }
                }}
                className="flex-1 min-w-[160px] bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-6 rounded-full font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105 transition-all duration-300">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Add to Cart
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`flex-1 min-w-[160px] border-2 py-3 px-6 rounded-full font-bold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 ${
                  wishlisted
                    ? 'bg-red-500 text-white border-red-500'
                    : 'border-blue-500 text-blue-500 hover:bg-blue-50'
                }`}
              >
                <svg className="w-5 h-5" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>

            {/* Description */}
            <div className="bg-gray-50 rounded-2xl p-4 mt-2">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Product Description</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      {/* Offers Modal */}
      {showOffersModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowOffersModal(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold">🏷️ Exclusive Offers</h2>
                  <p className="text-blue-100 text-sm mt-0.5">Apply an offer before adding to cart</p>
                </div>
                <button
                  onClick={() => setShowOffersModal(false)}
                  className="bg-white/20 hover:bg-white/30 rounded-full w-8 h-8 flex items-center justify-center transition"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Offer Cards */}
            <div className="p-6 flex flex-col gap-3">
              {OFFERS.map((offer) => {
                const isSelected = selectedOffer === offer.id;
                const isDisabled = offer.id === 'bulk20' && selectedQty < 500;
                return (
                  <button
                    key={offer.id}
                    disabled={isDisabled}
                    onClick={() => setSelectedOffer(isSelected ? null : offer.id)}
                    className={`w-full text-left rounded-2xl border-2 p-4 transition-all duration-200 ${
                      isDisabled
                        ? 'opacity-40 cursor-not-allowed border-gray-100 bg-gray-50'
                        : isSelected
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-100 bg-white hover:border-blue-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Radio */}
                      <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                        isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${offer.tagColor}`}>
                            {offer.tag}
                          </span>
                          <span className="text-[10px] text-gray-400 font-medium">{offer.badge}</span>
                        </div>
                        <p className="font-bold text-gray-900 text-sm">{offer.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                          {isDisabled ? '⚠️ Requires minimum 500 pcs order' : offer.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Preview savings */}
                    {isSelected && totalPrice && (
                      <div className="mt-3 pt-3 border-t border-blue-100 flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {offer.id === 'bogo' ? `${selectedQty} → ${selectedQty * 2} pcs (free double)` : `${selectedQty} pcs`}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400 line-through">₹{totalPrice}</span>
                          <span className="text-base font-extrabold text-blue-500">₹{offerPrice}</span>
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 flex flex-col gap-3">
              {selectedOffer && offerPrice && (
                <div className="bg-gradient-to-r from-blue-50 to-blue-50 rounded-xl px-4 py-3 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">You pay</p>
                    <p className="text-2xl font-extrabold text-blue-500">₹{offerPrice}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-500">You get</p>
                    <p className="text-sm font-bold text-gray-800">{offerQty} pcs</p>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  const appliedOffer = selectedOffer ? OFFERS.find(o => o.id === selectedOffer)?.title ?? null : null;
                  handlePlaceOrder(offerQty, offerPrice ?? totalPrice ?? '0', appliedOffer);
                }}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3.5 rounded-full font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {selectedOffer ? 'Apply Offer & Add to Cart' : 'Add to Cart'}
              </button>

              <button
                onClick={() => {
                  handlePlaceOrder(selectedQty > 0 ? selectedQty : 1, totalPrice ?? '0', null);
                }}
                className="w-full text-gray-500 text-sm font-medium py-2 hover:text-gray-800 transition"
              >
                Skip offers, add without discount
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
