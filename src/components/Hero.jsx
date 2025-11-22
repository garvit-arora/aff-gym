import { FaDumbbell, FaMapMarkerAlt, FaClock, FaFire, FaTrophy, FaUsers } from 'react-icons/fa'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
      {/* Dark Gym Background with Grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Animated Weight Plates */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 border-8 border-primary-500 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border-6 border-accent-500 rounded-full opacity-20 animate-pulse animation-delay-1000"></div>
        <div className="absolute bottom-32 left-1/4 w-28 h-28 border-8 border-primary-400 rounded-full opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 right-1/3 w-20 h-20 border-6 border-accent-400 rounded-full opacity-20 animate-pulse animation-delay-3000"></div>
      </div>

      {/* Barbell Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-full h-2 bg-gradient-to-r from-transparent via-primary-500/30 to-transparent transform -rotate-12"></div>
      <div className="absolute bottom-1/4 right-0 w-full h-2 bg-gradient-to-r from-transparent via-accent-500/30 to-transparent transform rotate-12"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Main Content */}
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-primary-500/20 border border-primary-500/50 px-4 py-2 rounded-full text-sm font-semibold text-primary-400 mb-4">
              <FaFire className="text-orange-500" />
              <span>ROHINI & PITAMPURA</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black font-display leading-none">
              <span className="block text-white">LIFT.</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-500 to-accent-500">
                GRIND.
              </span>
              <span className="block text-white">GAIN.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 font-medium leading-relaxed max-w-xl">
              Where <span className="text-primary-400 font-bold">WEAKNESS</span> goes to die. 
              Build the body you deserve with <span className="text-accent-400 font-bold">ELITE</span> training.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#membership"
                className="group relative px-8 py-5 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-bold text-lg rounded-lg overflow-hidden transform hover:scale-105 transition-all duration-200 shadow-2xl shadow-primary-500/50"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  START YOUR GRIND
                  <FaDumbbell className="group-hover:rotate-12 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </a>
              <a
                href="#trainers"
                className="px-8 py-5 bg-transparent text-white font-bold text-lg rounded-lg border-2 border-white/30 hover:border-primary-500 hover:bg-primary-500/10 transition-all duration-200"
              >
                MEET TRAINERS
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-800">
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary-400 mb-1">5K+</div>
                <div className="text-sm text-gray-500 font-semibold">MEMBERS</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-accent-400 mb-1">10+</div>
                <div className="text-sm text-gray-500 font-semibold">EXPERT TRAINERS</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-black text-primary-400 mb-1">24/7</div>
                <div className="text-sm text-gray-500 font-semibold">ACCESS</div>
              </div>
            </div>
          </div>

          {/* Right Side - Visual Elements */}
          <div className="relative hidden lg:block">
            {/* Large Dumbbell Icon */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <FaDumbbell className="text-9xl text-primary-500/20 rotate-12 animate-pulse" />
              </div>
              <div className="relative bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-800 shadow-2xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 bg-primary-500/10 border border-primary-500/30 rounded-lg p-4">
                    <FaMapMarkerAlt className="text-primary-400 text-2xl" />
                    <div>
                      <div className="text-white font-bold">ROHINI & PITAMPURA</div>
                      <div className="text-gray-400 text-sm">Premium Locations</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-accent-500/10 border border-accent-500/30 rounded-lg p-4">
                    <FaClock className="text-accent-400 text-2xl" />
                    <div>
                      <div className="text-white font-bold">6 AM - 11 PM</div>
                      <div className="text-gray-400 text-sm">Daily Access</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-primary-500/10 border border-primary-500/30 rounded-lg p-4">
                    <FaTrophy className="text-yellow-400 text-2xl" />
                    <div>
                      <div className="text-white font-bold">ELITE EQUIPMENT</div>
                      <div className="text-gray-400 text-sm">World-Class Facilities</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar - Mobile Visible */}
        <div className="lg:hidden mt-12 grid grid-cols-2 gap-4">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 text-center">
            <FaMapMarkerAlt className="text-primary-400 text-2xl mx-auto mb-2" />
            <div className="text-white font-bold">ROHINI & PITAMPURA</div>
          </div>
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-4 text-center">
            <FaClock className="text-accent-400 text-2xl mx-auto mb-2" />
            <div className="text-white font-bold">6 AM - 11 PM</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-gray-500 font-semibold">SCROLL</span>
          <div className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary-500 rounded-full mt-2"></div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        .animate-pulse {
          animation: pulse 3s ease-in-out infinite;
        }
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-3000 {
          animation-delay: 3s;
        }
      `}</style>
    </section>
  )
}

export default Hero

