import ProductCard from './ProductCard';
import { products } from '@/lib/products';

export default function ProductGrid() {
  const featured = products.slice(0, 8);

  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Featured Products
            </h2>
            <p className="text-gray-500">Discover our best-selling packaging solutions</p>
          </div>
          <button className="text-blue-600 font-semibold hover:text-blue-600 transition flex items-center gap-1">
            View All <span>→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              category={product.category}
              price={`₹${product.price.toFixed(2)}`}
              originalPrice={`₹${product.originalPrice.toFixed(2)}`}
              image={product.image}
              rating={product.rating}
              quantity={product.quantity}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-12 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-blue-300 hover:scale-105 transition-all duration-300">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
}
