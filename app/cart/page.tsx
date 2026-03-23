'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { getProductById } from '@/lib/products';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const FREE_DELIVERY_THRESHOLD = 2000;

const STATIC_ITEM = {
  name: 'Cake Box',
  image: '/box-2.png',
  size: '300ml',
  material: 'steel',
  qty: 200,
  unitPrice: 9,
  originalUnitPrice: 12,
  offerTitle: '25% Bulk Discount',
};
const STATIC_ITEM_LINE_TOTAL = STATIC_ITEM.unitPrice * STATIC_ITEM.qty; // 1800

export default function CartPage() {
  const { cartItems, removeFromCart, updateCartQty, clearCart } = useStore();
  const router = useRouter();

  const [showConfirm, setShowConfirm] = useState(false);
  const [orderId] = useState('ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase());

  const [queryForm, setQueryForm] = useState({ name: '', email: '', phone: '' });
  const [querySubmitted, setQuerySubmitted] = useState(false);
  const [queryError, setQueryError] = useState('');

  const handleQuerySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryForm.name.trim() || !queryForm.email.trim() || !queryForm.phone.trim()) {
      setQueryError('Please fill in all fields.');
      return;
    }
    setQueryError('');
    setQuerySubmitted(true);
    setQueryForm({ name: '', email: '', phone: '' });
  };

  const dynamicSubtotal = cartItems.reduce((sum, item) => sum + item.pricePaid, 0);
  const subtotal = dynamicSubtotal + STATIC_ITEM_LINE_TOTAL;
  const discount = cartItems.reduce((sum, item) => {
    const base = item.unitPrice * item.qty;
    return sum + Math.max(0, base - item.pricePaid);
  }, 0);
  const deliveryCharge = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 99;
  const totalPayable = subtotal + deliveryCharge;

  if (cartItems.length === 0 && !showConfirm) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">Add some products to get started</p>
          <Link href="/" className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all duration-200">
            Shop Now
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-4 flex-wrap">
          <Link href="/" className="text-blue-600 hover:underline font-medium">Home</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-500 font-medium">Cart</span>
        </nav>

        {/* Promo Strip Banner */}
        <div className="w-full bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 rounded-2xl px-5 py-3 mb-5 flex items-center justify-center gap-3 shadow-sm overflow-hidden relative">
          <span className="absolute left-0 top-0 h-full w-24 bg-white/10 blur-2xl rounded-full -translate-x-8" />
          <span className="absolute right-0 bottom-0 h-full w-24 bg-white/10 blur-2xl rounded-full translate-x-8" />
          <i className="fa-solid fa-tag text-yellow-200 text-base" />
          <p className="text-white text-sm font-semibold tracking-wide text-center">
            Shop up to <span className="font-extrabold text-yellow-200">₹5000</span> and get{' '}
            <span className="font-extrabold text-yellow-200">60% OFF</span> on your order!
          </p>
          <i className="fa-solid fa-bolt text-yellow-200 text-base" />
        </div>

        {/* Cart Header */}
        <div className="bg-white rounded-2xl border border-gray-200 px-5 py-4 flex items-center justify-between mb-5">
          <div>
            <p className="font-bold text-gray-900 text-base">
              You have {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in the cart
            </p>
            <p className="text-sm text-gray-500 mt-0.5">Review or modify your cart</p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs font-bold text-blue-600 hover:text-blue-600 tracking-widest uppercase transition-colors duration-200"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {cartItems.map((item) => {
              const product = getProductById(item.id);
              if (!product) return null;
              const lineTotal = item.pricePaid;
              return (
                <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-5">
                  <div className="flex items-start gap-4">
                    {/* Image */}
                    <div className="w-20 h-20 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <img src={product.image} alt={product.name} className="w-14 h-14 object-contain" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 text-sm leading-snug">{product.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">₹{item.unitPrice} / 1pcs</p>
                      {item.size && (
                        <p className="text-xs text-gray-400 mt-0.5">{item.size} · {item.material}</p>
                      )}
                      <p className="text-xs text-gray-400 mt-0.5">
                        M.R.P.: <span className="line-through">₹{item.originalUnitPrice * item.qty}</span>
                      </p>
                      <p className="text-xs font-semibold text-green-600 mt-0.5">
                        Saving: ₹{(item.originalUnitPrice - item.unitPrice) * item.qty}
                      </p>
                      {item.offerTitle && (
                        <span className="inline-block mt-1 text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                          {item.offerTitle}
                        </span>
                      )}
                    </div>

                    {/* Qty stepper + price */}
                    <div className="flex flex-col items-end gap-3 flex-shrink-0">
                      {/* Price */}
                      <div className="text-right">
                        <p className="text-lg font-extrabold text-blue-500">₹{lineTotal}</p>
                        <p className="text-xs text-gray-400">{item.qty} * ₹{item.unitPrice}</p>
                      </div>

                      {/* Qty pill */}
                      <div className="flex items-center bg-gradient-to-r from-blue-500 to-blue-500 rounded-full px-1 py-1 gap-1">
                        <button
                          onClick={() => updateCartQty(item.id, -100)}
                          className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white font-bold text-lg leading-none transition"
                        >
                          −
                        </button>
                        <span className="text-white font-bold text-sm w-12 text-center">{item.qty}</span>
                        <button
                          onClick={() => updateCartQty(item.id, 100)}
                          className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white font-bold text-lg leading-none transition"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            {/* Static Cart Item */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-start gap-4">
                {/* Image */}
                <div className="w-20 h-20 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <img src={STATIC_ITEM.image} alt={STATIC_ITEM.name} className="w-14 h-14 object-contain" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm leading-snug">{STATIC_ITEM.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">₹{STATIC_ITEM.unitPrice} / 1pcs</p>
                  <p className="text-xs text-gray-400 mt-0.5">{STATIC_ITEM.size} · {STATIC_ITEM.material}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    M.R.P.: <span className="line-through">₹{STATIC_ITEM.originalUnitPrice * STATIC_ITEM.qty}</span>
                  </p>
                  <p className="text-xs font-semibold text-green-600 mt-0.5">
                    Saving: ₹{(STATIC_ITEM.originalUnitPrice - STATIC_ITEM.unitPrice) * STATIC_ITEM.qty}
                  </p>
                  <span className="inline-block mt-1 text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                    {STATIC_ITEM.offerTitle}
                  </span>
                </div>

                {/* Price + Static Qty */}
                <div className="flex flex-col items-end gap-3 flex-shrink-0">
                  <div className="text-right">
                    <p className="text-lg font-extrabold text-blue-500">₹{STATIC_ITEM_LINE_TOTAL}</p>
                    <p className="text-xs text-gray-400">{STATIC_ITEM.qty} * ₹{STATIC_ITEM.unitPrice}</p>
                  </div>
                  <div className="flex items-center bg-gradient-to-r from-blue-500 to-blue-500 rounded-full px-4 py-2">
                    <span className="text-white font-bold text-sm w-12 text-center">{STATIC_ITEM.qty}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Billing + Continue */}
          <div className="flex flex-col gap-4">
            {/* Billing Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <p className="font-bold text-gray-900 text-base mb-1">Billing</p>
              <p className="text-sm text-gray-500 mb-4">Review your bill ({cartItems.length + 1} item{cartItems.length + 1 !== 1 ? 's' : ''})</p>

              <div className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold text-gray-800">₹{Math.round(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Delivery Charge</span>
                  <span className="font-semibold text-gray-800">₹{deliveryCharge}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Discount</span>
                  <span className="font-semibold text-green-600">
                    {discount > 0 ? `- ₹${Math.round(discount)}` : '- ₹0'}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between">
                  <span className="font-bold text-blue-500">Total Payable</span>
                  <span className="font-extrabold text-blue-500">₹{Math.round(totalPayable)}</span>
                </div>
              </div>
            </div>

            {/* Free delivery notice */}
            <div className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-3">
              <div className="text-2xl">🚚</div>
              <p className="text-sm text-gray-600 leading-snug">
                Home delivery is <strong>FREE</strong> when order value is{' '}
                <strong>₹{FREE_DELIVERY_THRESHOLD}</strong> or above.
              </p>
            </div>

            {/* Continue Button */}
            <button
              onClick={() => setShowConfirm(true)}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-2xl font-extrabold text-base tracking-widest uppercase hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
            >
              Continue
            </button>
          </div>
        </div>

        {/* Unable to Place Order – Query Form */}
        <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 text-base">Ask for Question</h3>
              <p className="text-xs text-gray-500">Fill in your details and we’ll get back to you shortly.</p>
            </div>
          </div>

          <form onSubmit={handleQuerySubmit} className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                value={queryForm.name}
                onChange={(e) => setQueryForm({ ...queryForm, name: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Email Address</label>
              <input
                type="email"
                placeholder="you@email.com"
                value={queryForm.email}
                onChange={(e) => setQueryForm({ ...queryForm, email: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-gray-600">Phone Number</label>
              <input
                type="tel"
                placeholder="+91 00000 00000"
                value={queryForm.phone}
                onChange={(e) => setQueryForm({ ...queryForm, phone: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              />
            </div>
            {queryError && (
              <p className="sm:col-span-3 text-xs text-red-500 font-medium -mt-1">{queryError}</p>
            )}
            <div className="sm:col-span-3">
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-2.5 rounded-xl font-bold text-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200"
              >
                Submit Query
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />



      {/* Order Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowConfirm(false)}
          />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Success Header */}
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-7 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-extrabold">Order Placed!</h2>
              <p className="text-green-100 text-sm mt-1">Your order has been successfully placed</p>
            </div>

            {/* Details */}
            <div className="p-6 flex flex-col gap-4">
              <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Order ID</span>
                  <span className="font-bold text-gray-800">{orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Items</span>
                  <span className="font-semibold text-gray-800">{cartItems.length + 1} products</span>
                </div>
                {cartItems.map((item) => {
                  const p = getProductById(item.id);
                  return (
                    <div key={item.id} className="flex justify-between text-xs">
                      <span className="text-gray-500 max-w-[55%] truncate">{p?.name}</span>
                      <span className="font-semibold text-gray-700">{item.qty} pcs · ₹{item.pricePaid}</span>
                    </div>
                  );
                })}
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500 max-w-[55%] truncate">{STATIC_ITEM.name}</span>
                  <span className="font-semibold text-gray-700">{STATIC_ITEM.qty} pcs · ₹{STATIC_ITEM_LINE_TOTAL}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between">
                  <span className="text-gray-500">Delivery Charge</span>
                  <span className="font-semibold text-gray-800">₹{deliveryCharge}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-gray-700">Total Paid</span>
                  <span className="text-xl font-extrabold text-blue-500">₹{Math.round(totalPayable)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Est. Delivery</span>
                  <span className="font-semibold text-gray-800">5 – 7 Business Days</span>
                </div>
              </div>

              <button
                onClick={() => {
                  clearCart();
                  setShowConfirm(false);
                  router.push('/');
                }}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3.5 rounded-full font-bold hover:shadow-lg hover:scale-[1.02] transition-all duration-200"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Query Submitted Popup */}
      {querySubmitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setQuerySubmitted(false)} />
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-7 text-white text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-9 h-9" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-extrabold">Query Sent!</h2>
              <p className="text-blue-100 text-sm mt-1">We’ll get back to you shortly.</p>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-500 text-center mb-4">Our support team will reach out within 24 hours to help you complete your order.</p>
              <button
                onClick={() => setQuerySubmitted(false)}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-full font-bold hover:shadow-md transition-all duration-200"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
