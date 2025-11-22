import { FaDumbbell, FaUsers, FaTrophy, FaHeartbeat } from 'react-icons/fa'

const About = () => {
  const features = [
    {
      icon: <FaDumbbell className="text-4xl" />,
      title: "State-of-the-Art Equipment",
      description: "Latest fitness equipment from world-renowned brands for the best workout experience."
    },
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Expert Trainers",
      description: "Certified and experienced trainers dedicated to helping you achieve your fitness goals."
    },
    {
      icon: <FaTrophy className="text-4xl" />,
      title: "Proven Results",
      description: "Thousands of satisfied members who have transformed their lives with us."
    },
    {
      icon: <FaHeartbeat className="text-4xl" />,
      title: "Holistic Approach",
      description: "We focus on overall wellness - physical fitness, mental health, and nutrition."
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            About <span className="text-primary-600">AFF Gym</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a premium fitness center committed to helping you achieve your fitness goals with world-class facilities and expert guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Choose AFF Gym?</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              At AFF Gym, we believe that fitness is not just about building muscles, but about building a better you. 
              Our state-of-the-art facilities in Rohini and Pitampura are designed to provide you with the best fitness experience.
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Our team of certified trainers brings years of experience and passion to help you on your fitness journey. 
              Whether you're a beginner or an advanced athlete, we have programs tailored to your needs.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We offer a comprehensive approach to fitness, including strength training, cardio, functional training, 
              and nutritional guidance to ensure you achieve sustainable results.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-4">Our Mission</h4>
              <p className="text-lg leading-relaxed">
                To empower individuals to lead healthier, happier lives through fitness, 
                providing them with the tools, knowledge, and support they need to succeed.
              </p>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-200"
            >
              <div className="text-primary-600 mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                {feature.title}
              </h4>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trainer Intro Section */}
        <div className="mt-20 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold font-display mb-4">
              Meet Our Expert Trainers
            </h3>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Our trainers are not just instructors, they are your partners in achieving your fitness goals. 
              Each trainer brings unique expertise and a passion for helping you succeed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                AT
              </div>
              <h4 className="text-xl font-semibold text-center mb-2">Aman Thakur</h4>
              <p className="text-gray-400 text-center text-sm mb-3">Senior Fitness Coach</p>
              <p className="text-gray-300 text-sm text-center">
                10+ years of experience in strength training and bodybuilding
              </p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-accent-400 to-accent-600 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                RK
              </div>
              <h4 className="text-xl font-semibold text-center mb-2">Rahul Kumar</h4>
              <p className="text-gray-400 text-center text-sm mb-3">Functional Training Expert</p>
              <p className="text-gray-300 text-sm text-center">
                Specialized in functional movement and injury prevention
              </p>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                PS
              </div>
              <h4 className="text-xl font-semibold text-center mb-2">Priya Sharma</h4>
              <p className="text-gray-400 text-center text-sm mb-3">Nutrition & Wellness Coach</p>
              <p className="text-gray-300 text-sm text-center">
                Expert in nutrition planning and holistic wellness programs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

