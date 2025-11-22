import { FaStar, FaQuoteLeft } from 'react-icons/fa'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Business Professional",
      image: "RK",
      rating: 5,
      text: "AFF Gym has transformed my life! The trainers are incredibly knowledgeable and supportive. I've lost 15kg in 3 months and feel stronger than ever. The facilities are top-notch and the atmosphere is motivating.",
      location: "Rohini"
    },
    {
      name: "Priya Sharma",
      role: "Fitness Enthusiast",
      image: "PS",
      rating: 5,
      text: "Best gym in Delhi! The equipment is always clean and well-maintained. My trainer Aman has been amazing - he's helped me achieve my bodybuilding goals. Highly recommend AFF Gym to everyone!",
      location: "Pitampura"
    },
    {
      name: "Amit Singh",
      role: "Student",
      image: "AS",
      rating: 5,
      text: "As a student, I was looking for an affordable yet premium gym. AFF Gym exceeded my expectations! The community here is so supportive and the trainers really care about your progress.",
      location: "Rohini"
    },
    {
      name: "Sneha Patel",
      role: "Working Professional",
      image: "SP",
      rating: 5,
      text: "I've been a member for 6 months and the results speak for themselves. The nutrition guidance from Priya ma'am combined with the workout plans has helped me achieve my dream body. This is truly a premium gym!",
      location: "Pitampura"
    },
    {
      name: "Vikram Mehta",
      role: "Athlete",
      image: "VM",
      rating: 5,
      text: "The sports performance training here is exceptional. Arjun sir's expertise has taken my game to the next level. The gym has everything an athlete needs - from strength training to recovery facilities.",
      location: "Rohini"
    },
    {
      name: "Anjali Reddy",
      role: "Homemaker",
      image: "AR",
      rating: 5,
      text: "I was hesitant to join a gym at first, but AFF Gym made me feel so welcome! The trainers are patient and understanding. I've gained so much confidence and strength. Thank you AFF Gym!",
      location: "Pitampura"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            What Our <span className="text-primary-600">Members Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our members have to say about their experience at AFF Gym.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400" />
                ))}
              </div>
              <FaQuoteLeft className="text-primary-400 text-2xl mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-xs text-primary-600 mt-1">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Badge */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-8 text-white max-w-3xl">
            <h3 className="text-3xl font-bold font-display mb-4">
              Premium & Elegant Fitness Experience
            </h3>
            <p className="text-lg text-white/90 mb-6">
              Join thousands of satisfied members who have transformed their lives at AFF Gym. 
              Experience the difference of a premium fitness center.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                ⭐ 4.9/5 Rating
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                👥 5000+ Members
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                🏆 Award Winning
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                💎 Premium Facilities
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials

