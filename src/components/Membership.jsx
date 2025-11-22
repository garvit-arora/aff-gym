import { FaCheck, FaClock, FaMapMarkerAlt } from 'react-icons/fa'

const Membership = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹1,999",
      period: "per month",
      features: [
        "Access to all equipment",
        "Locker facility",
        "Group classes",
        "Basic consultation",
        "Valid for 1 month"
      ],
      popular: false
    },
    {
      name: "Premium",
      price: "₹3,499",
      period: "per month",
      features: [
        "Everything in Basic",
        "Personal trainer (4 sessions/month)",
        "Nutrition consultation",
        "Progress tracking",
        "Priority booking",
        "Valid for 1 month"
      ],
      popular: true
    },
    {
      name: "Elite",
      price: "₹5,999",
      period: "per month",
      features: [
        "Everything in Premium",
        "Unlimited personal training",
        "Custom meal plans",
        "Body composition analysis",
        "24/7 gym access",
        "Valid for 1 month"
      ],
      popular: false
    },
    {
      name: "Annual",
      price: "₹29,999",
      period: "per year",
      features: [
        "Everything in Premium",
        "12 months access",
        "Save ₹12,000",
        "Free nutrition consultation",
        "Priority support",
        "Valid for 12 months"
      ],
      popular: false,
      savings: true
    }
  ]

  const timings = [
    { day: "Monday - Friday", time: "6:00 AM - 11:00 PM" },
    { day: "Saturday", time: "7:00 AM - 10:00 PM" },
    { day: "Sunday", time: "8:00 AM - 9:00 PM" }
  ]

  return (
    <section id="membership" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            Membership <span className="text-primary-600">Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan that fits your fitness goals and lifestyle. 
            All plans include access to our premium facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 ${
                plan.popular
                  ? 'border-primary-500 scale-105 md:scale-110'
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 text-sm font-semibold">
                  MOST POPULAR
                </div>
              )}
              {plan.savings && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-1 text-sm font-semibold">
                  BEST VALUE
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FaCheck className="text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Gym Timings Section */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl md:text-4xl font-bold font-display mb-4 flex items-center justify-center gap-3">
              <FaClock className="text-primary-400" />
              Gym Timings
            </h3>
            <p className="text-gray-300 text-lg">
              We're open throughout the week to fit your schedule
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {timings.map((schedule, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700 text-center"
              >
                <h4 className="text-xl font-semibold mb-2">{schedule.day}</h4>
                <p className="text-primary-400 text-lg font-medium">{schedule.time}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary-500/20 backdrop-blur-sm px-6 py-3 rounded-full border border-primary-500/30">
              <FaMapMarkerAlt className="text-primary-400" />
              <span className="text-gray-300">
                Available at <span className="font-semibold text-white">Rohini</span> and <span className="font-semibold text-white">Pitampura</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Membership

