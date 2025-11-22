import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaDumbbell } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <FaDumbbell className="text-primary-400 text-2xl" />
              <span className="text-2xl font-bold font-display text-white">
                <span className="text-primary-400">AFF</span> GYM
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              Premium fitness center in Rohini & Pitampura. Transform your body and mind with expert trainers and world-class facilities.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-400 transition-colors">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-primary-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition-colors">About Us</a></li>
              <li><a href="#trainers" className="hover:text-primary-400 transition-colors">Trainers</a></li>
              <li><a href="#membership" className="hover:text-primary-400 transition-colors">Membership</a></li>
              <li><a href="#store" className="hover:text-primary-400 transition-colors">Store</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#trainers" className="hover:text-primary-400 transition-colors">Personal Training</a></li>
              <li><a href="#membership" className="hover:text-primary-400 transition-colors">Group Classes</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition-colors">Nutrition Guidance</a></li>
              <li><a href="#store" className="hover:text-primary-400 transition-colors">Supplements</a></li>
              <li><a href="#contact" className="hover:text-primary-400 transition-colors">Consultation</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>📍 Rohini & Pitampura</li>
              <li>📞 +91 98765 43210</li>
              <li>✉️ info@affgym.com</li>
              <li>🕐 6:00 AM - 11:00 PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} AFF Gym. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

