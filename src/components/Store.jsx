import { useState } from 'react'
import { FaShoppingCart, FaStar, FaPlus, FaMinus } from 'react-icons/fa'

const Store = () => {
  const [cart, setCart] = useState([])

  const products = [
    {
      id: 1,
      name: "Whey Protein - Chocolate",
      category: "Proteins",
      price: 2499,
      originalPrice: 2999,
      rating: 4.8,
      image: "🥤",
      description: "Premium whey protein isolate, 2kg pack",
      inStock: true
    },
    {
      id: 2,
      name: "Mass Gainer - Vanilla",
      category: "Proteins",
      price: 3299,
      originalPrice: 3799,
      rating: 4.7,
      image: "💪",
      description: "High-calorie mass gainer, 3kg pack",
      inStock: true
    },
    {
      id: 3,
      name: "BCAA Powder",
      category: "Supplements",
      price: 1499,
      originalPrice: 1799,
      rating: 4.9,
      image: "⚡",
      description: "Fast-absorbing BCAA for recovery",
      inStock: true
    },
    {
      id: 4,
      name: "Pre-Workout Energy",
      category: "Supplements",
      price: 1999,
      originalPrice: 2299,
      rating: 4.6,
      image: "🔥",
      description: "Boost your workout performance",
      inStock: true
    },
    {
      id: 5,
      name: "Gym Gloves",
      category: "Accessories",
      price: 599,
      originalPrice: 799,
      rating: 4.5,
      image: "🧤",
      description: "Premium leather gym gloves",
      inStock: true
    },
    {
      id: 6,
      name: "Resistance Bands Set",
      category: "Accessories",
      price: 899,
      originalPrice: 1199,
      rating: 4.7,
      image: "🎯",
      description: "5-piece resistance band set",
      inStock: true
    },
    {
      id: 7,
      name: "Protein Shaker Bottle",
      category: "Accessories",
      price: 399,
      originalPrice: 599,
      rating: 4.8,
      image: "🍼",
      description: "Premium shaker with mixing ball",
      inStock: true
    },
    {
      id: 8,
      name: "Creatine Monohydrate",
      category: "Supplements",
      price: 1299,
      originalPrice: 1599,
      rating: 4.9,
      image: "💊",
      description: "Pure creatine monohydrate, 500g",
      inStock: true
    },
    {
      id: 9,
      name: "Gym Towel Set",
      category: "Accessories",
      price: 699,
      originalPrice: 999,
      rating: 4.6,
      image: "🧺",
      description: "3-piece premium gym towel set",
      inStock: true
    }
  ]

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change
        if (newQuantity <= 0) return null
        return { ...item, quantity: newQuantity }
      }
      return item
    }).filter(Boolean))
  }

  const getTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const categories = ["All", "Proteins", "Supplements", "Accessories"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory)

  return (
    <section id="store" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            Gym <span className="text-primary-600">Store</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Shop premium proteins, supplements, and gym accessories. 
            Quality products at the best prices for your fitness journey.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProducts.map((product) => {
            const cartItem = cart.find(item => item.id === product.id)
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 group"
              >
                <div className="relative h-64 bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
                  <div className="text-8xl group-hover:scale-110 transition-transform duration-300">
                    {product.image}
                  </div>
                  {product.originalPrice > product.price && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-1 ml-auto">
                      <FaStar className="text-yellow-400 text-sm" />
                      <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl font-bold text-gray-900">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                  {cartItem ? (
                    <div className="flex items-center justify-between bg-gray-50 rounded-lg p-2">
                      <button
                        onClick={() => updateQuantity(product.id, -1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FaMinus className="text-gray-600" />
                      </button>
                      <span className="font-semibold text-gray-900">{cartItem.quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, 1)}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <FaPlus className="text-gray-600" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <FaShoppingCart /> Add to Cart
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl z-40 p-4">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary-500 text-white px-4 py-2 rounded-lg font-semibold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} items
                </div>
                <div className="text-lg font-semibold text-gray-900">
                  Total: <span className="text-primary-600">₹{getTotal().toLocaleString()}</span>
                </div>
              </div>
              <button className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Store

