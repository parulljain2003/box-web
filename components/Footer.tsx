export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">
      <div className="w-full px-6 md:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* About Section */}
            <div>
              <h3 className="text-white font-bold text-xl mb-6">About</h3>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">About Us</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Return Policy</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Refund Policy</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Cancellation Policy</a></li>
              </ul>
            </div>

            {/* Account Section */}
            <div>
              <h3 className="text-white font-bold text-xl mb-6">You</h3>
              <ul className="space-y-3">
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Wishlist</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Order History</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition duration-200 font-medium">Terms & Conditions</a></li>
              </ul>
            </div>

            {/* Social Section */}
            <div>
              <h3 className="text-white font-bold text-xl mb-6">Social</h3>
              <div className="flex gap-5 items-center">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-400 flex items-center justify-center text-white text-lg hover:scale-110 hover:shadow-lg transition-all duration-200">
                  <i className="fa-brands fa-instagram" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg hover:scale-110 hover:shadow-lg transition-all duration-200">
                  <i className="fa-brands fa-facebook-f" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-black border border-gray-600 flex items-center justify-center text-white text-lg hover:scale-110 hover:shadow-lg transition-all duration-200">
                  <i className="fa-brands fa-x-twitter" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white text-lg hover:scale-110 hover:shadow-lg transition-all duration-200">
                  <i className="fa-brands fa-youtube" />
                </a>
              </div>
            </div>

            {/* Newsletter Section */}
            <div>
              <h3 className="text-white font-bold text-xl mb-6">Newsletter</h3>
              <p className="text-gray-400 text-sm mb-5 leading-relaxed">Subscribe to get special offers and updates</p>
              <div className="flex rounded-xl overflow-hidden border border-gray-600 focus-within:border-blue-500 transition-colors duration-200">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-gray-800 text-white placeholder-gray-500 px-4 py-3 w-full text-sm font-medium focus:outline-none"
                />
                <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-3 hover:from-blue-400 hover:to-blue-500 hover:shadow-lg transition-all duration-200 font-bold flex items-center justify-center flex-shrink-0">
                  <i className="fa-solid fa-arrow-right" />
                </button>
              </div>
            </div>
          </div>

       
        </div>
      </div>
    </footer>
  );
}
