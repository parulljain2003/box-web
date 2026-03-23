export default function Categories() {
  const categories = [
    {
      id: 1,
      name: 'RECTANGLE CONTAINER',
      icon: '📦',
      color: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      id: 2,
      name: 'Salad Container',
      icon: '🛍️',
      color: 'bg-pink-100',
      textColor: 'text-pink-600'
    },
    {
      id: 3,
      name: 'Boat Tray',
      icon: '🥡',
      color: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      id: 4,
      name: 'Wrapping',
      icon: '📋',
      color: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    {
      id: 5,
      name: 'Cake Boxes',
      icon: '🏷️',
      color: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      id: 6,
      name: 'Damati Container',
      icon: '✨',
      color: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    }
  ];

  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Shop by Category
          </h2>
          <p className="text-gray-500 text-base">Pick a category to continue</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`${category.color} rounded-2xl p-5 text-center hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 cursor-pointer`}
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h3 className={`${category.textColor} font-semibold text-sm leading-snug`}>
                {category.name}
              </h3>
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-600 transition duration-300">
            View All <span className="text-lg">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
