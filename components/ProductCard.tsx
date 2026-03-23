'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';

interface ProductCardProps {
  id: number;
  name: string;
  category: string;
  price: string;
  originalPrice?: string;
  image: string;
  rating: number;
  quantity?: number;
}

export default function ProductCard({ 
  id, 
  name, 
  category, 
  price, 
  originalPrice,
  image, 
  rating,
  quantity
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(id);

  return (
    <Link href={`/product/${id}`} className="block">
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100">
      {/* Image Container */}
      <div className="relative h-48 bg-blue-50 overflow-hidden flex items-center justify-center">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
        />
        {/* NEW badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-500 to-blue-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
          NEW
        </div>
        {/* Wishlist heart */}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(id); }}
          className={`absolute top-3 right-3 bg-white w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors duration-200 ${wishlisted ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
        >
          <svg className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{category}</p>
        <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem]">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className={`w-3.5 h-3.5 ${i < rating ? 'text-blue-500' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="text-xs text-gray-400 ml-1">({rating})</span>
        </div>

        {/* Price and Add to Bag Button */}
        <div className="flex justify-between items-end mt-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-gray-900">{price}</span>
              {originalPrice && (
                <span className="text-sm text-gray-400 line-through">{originalPrice}</span>
              )}
            </div>
            {quantity && (
              <p className="text-xs text-gray-400 mt-0.5">/ {quantity} pcs</p>
            )}
          </div>
          <button
            onClick={(e) => { e.preventDefault(); addToCart(id); }}
            className="bg-gradient-to-r from-blue-500 to-blue-500 text-white w-9 h-9 rounded-full flex items-center justify-center shadow hover:shadow-lg hover:scale-110 transition-all duration-200"
          >
            {/* Shopping Bag Icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    </Link>
  );
}
