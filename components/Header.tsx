'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, wishlistCount } = useStore();

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-4">

        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className="border-2 border-blue-500 rounded-lg px-3 py-2 flex items-center gap-1.5">
            <span className="text-blue-500 text-lg font-black leading-none">◈</span>
            <span className="text-base font-extrabold tracking-tight text-gray-900">BOXPRO</span>
          </div>
        </Link>


        {/* Search Bar */}
        <div className="flex-1 hidden sm:flex items-center bg-gray-100 rounded-xl px-4 py-2.5 gap-2">
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search for products, categories..."
            className="bg-transparent text-sm text-gray-700 outline-none w-full placeholder-gray-400"
          />
        </div>

        {/* Right Icons: Wishlist, Cart, Account */}
        <div className="flex items-center gap-5 ml-2">
          {/* Wishlist */}
          <button className="hidden sm:flex flex-col items-center gap-0.5 text-gray-600 hover:text-blue-600 transition group relative">
            <div className="relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
            </div>
            <span className="text-xs font-medium">Wishlist</span>
          </button>

          {/* Cart */}
          <button className="hidden sm:flex flex-col items-center gap-0.5 text-gray-600 hover:text-blue-600 transition relative">
            <div className="relative">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </div>
            <span className="text-xs font-medium">Cart</span>
          </button>

          {/* Account */}
          <button className="hidden sm:flex flex-col items-center gap-0.5 text-gray-600 hover:text-blue-600 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs font-medium">Account</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="sm:hidden bg-gray-50 border-t border-gray-200 px-4 py-4 flex flex-col gap-3">
          <div className="flex items-center bg-white rounded-xl border border-gray-200 px-3 py-2 gap-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" placeholder="Search..." className="bg-transparent text-sm outline-none w-full" />
          </div>
          <a href="#" className="text-gray-700 font-medium hover:text-blue-600">Wishlist {wishlistCount > 0 && <span className="ml-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{wishlistCount}</span>}</a>
          <a href="#" className="text-gray-700 font-medium hover:text-blue-600">Cart {cartCount > 0 && <span className="ml-1 bg-blue-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cartCount}</span>}</a>
          <a href="#" className="text-gray-700 font-medium hover:text-blue-600">Account</a>
        </div>
      )}
    </header>
  );
}
