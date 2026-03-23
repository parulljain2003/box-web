export default function Hero() {
  return (
    <section className="w-full bg-gradient-to-br from-blue-50 via-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="flex flex-col items-center text-center">
          <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
            🎁 Premium Packaging Solutions
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight max-w-3xl">
            Premium Food{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
              Packaging
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl leading-relaxed">
            Discover our wide range of high-quality packaging materials for your food business.
            From boxes to bags, we have everything you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-blue-300 hover:scale-105 transition-all duration-300">
              Shop Now
            </button>
            <button className="border-2 border-blue-500 text-blue-600 bg-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 hover:scale-105 transition-all duration-300">
              View Collections
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-10 mt-16 text-center">
            <div>
              <p className="text-3xl font-extrabold text-blue-600">500+</p>
              <p className="text-sm text-gray-500 mt-1">Products</p>
            </div>
            <div className="border-l border-gray-200 pl-10">
              <p className="text-3xl font-extrabold text-blue-600">10K+</p>
              <p className="text-sm text-gray-500 mt-1">Happy Customers</p>
            </div>
            <div className="border-l border-gray-200 pl-10">
              <p className="text-3xl font-extrabold text-blue-600">Fast</p>
              <p className="text-sm text-gray-500 mt-1">Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
