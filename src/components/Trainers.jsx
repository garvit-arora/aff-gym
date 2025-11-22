import { useState } from 'react'
import { FaCheck, FaStar, FaTrophy, FaDumbbell } from 'react-icons/fa'

const Trainers = () => {
  const [selectedTrainer, setSelectedTrainer] = useState(null)

  const trainers = [
    {
      id: 1,
      name: "Aman Thakur",
      specialization: "Strength Training & Bodybuilding",
      experience: "10+ Years",
      rating: 4.9,
      image: "AT",
      bio: "Certified strength and conditioning specialist with expertise in powerlifting and bodybuilding. Has trained 500+ clients.",
      specialties: ["Bodybuilding", "Powerlifting", "Strength Training", "Muscle Building"],
      achievements: ["IFBB Certified", "500+ Clients Trained", "National Level Competitor"]
    },
    {
      id: 2,
      name: "Rahul Kumar",
      specialization: "Functional Training & CrossFit",
      experience: "8+ Years",
      rating: 4.8,
      image: "RK",
      bio: "Functional movement expert specializing in athletic performance and injury prevention. Former competitive athlete.",
      specialties: ["Functional Training", "CrossFit", "Athletic Performance", "Injury Prevention"],
      achievements: ["CrossFit Level 2", "Sports Performance Specialist", "300+ Athletes Trained"]
    },
    {
      id: 3,
      name: "Priya Sharma",
      specialization: "Nutrition & Weight Management",
      experience: "7+ Years",
      rating: 4.9,
      image: "PS",
      bio: "Registered nutritionist and wellness coach with expertise in weight management and lifestyle transformation.",
      specialties: ["Weight Loss", "Nutrition Planning", "Wellness Coaching", "Lifestyle Transformation"],
      achievements: ["Registered Nutritionist", "1000+ Transformations", "Wellness Expert"]
    },
    {
      id: 4,
      name: "Vikram Singh",
      specialization: "Cardio & Endurance Training",
      experience: "6+ Years",
      rating: 4.7,
      image: "VS",
      bio: "Marathon runner and endurance training specialist. Helps clients build cardiovascular fitness and stamina.",
      specialties: ["Cardio Training", "Endurance", "Marathon Prep", "Fat Loss"],
      achievements: ["Marathon Finisher", "Endurance Specialist", "400+ Clients"]
    },
    {
      id: 5,
      name: "Neha Patel",
      specialization: "Yoga & Flexibility",
      experience: "9+ Years",
      rating: 4.8,
      image: "NP",
      bio: "Certified yoga instructor and flexibility coach. Combines traditional yoga with modern fitness techniques.",
      specialties: ["Yoga", "Flexibility", "Mobility", "Stress Relief"],
      achievements: ["RYT 500 Certified", "Yoga Alliance Member", "600+ Students"]
    },
    {
      id: 6,
      name: "Arjun Mehta",
      specialization: "Sports Performance",
      experience: "12+ Years",
      rating: 5.0,
      image: "AM",
      bio: "Former professional athlete turned coach. Specializes in sports-specific training and performance optimization.",
      specialties: ["Sports Training", "Performance Optimization", "Agility Training", "Speed Development"],
      achievements: ["Former Pro Athlete", "Elite Performance Coach", "200+ Athletes"]
    }
  ]

  return (
    <section id="trainers" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            Choose Your <span className="text-primary-600">Trainer</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select from our team of expert trainers, each specializing in different areas of fitness. 
            Find the perfect match for your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-200 group cursor-pointer"
              onClick={() => setSelectedTrainer(trainer)}
            >
              <div className="relative h-64 bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl font-bold text-white">
                  {trainer.image}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <span className="text-sm font-semibold">{trainer.rating}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{trainer.name}</h3>
                <p className="text-primary-600 font-semibold mb-3">{trainer.specialization}</p>
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <FaTrophy className="text-accent-500" />
                  <span className="text-sm">{trainer.experience} Experience</span>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{trainer.bio}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedTrainer(trainer)
                  }}
                  className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 transform group-hover:scale-105"
                >
                  Select Trainer
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trainer Detail Modal */}
        {selectedTrainer && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedTrainer(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-48 bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl font-bold text-white">
                  {selectedTrainer.image}
                </div>
                <button
                  onClick={() => setSelectedTrainer(null)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm w-10 h-10 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                >
                  ×
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">{selectedTrainer.name}</h3>
                    <p className="text-primary-600 font-semibold text-lg">{selectedTrainer.specialization}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                    <FaStar className="text-yellow-400" />
                    <span className="font-semibold">{selectedTrainer.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{selectedTrainer.bio}</p>
                
                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FaDumbbell className="text-primary-600" />
                    Specialties
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedTrainer.specialties.map((specialty, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-primary-50 text-primary-700 rounded-full text-sm font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <FaTrophy className="text-accent-500" />
                    Achievements
                  </h4>
                  <ul className="space-y-2">
                    {selectedTrainer.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <FaCheck className="text-green-500" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-200 text-lg">
                  Book Training Session
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Trainers

