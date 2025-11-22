import { Helmet } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Trainers from './components/Trainers'
import Membership from './components/Membership'
import Testimonials from './components/Testimonials'
import Store from './components/Store'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Helmet>
        <title>AFF Gym - Premium Fitness Center | Rohini & Pitampura</title>
        <meta name="description" content="AFF Gym - Premium fitness center in Rohini and Pitampura. Expert trainers, state-of-the-art equipment, and personalized training programs. Join us today!" />
        <meta name="keywords" content="gym, fitness, rohini, pitampura, personal trainer, workout, bodybuilding, health, wellness, AFF gym" />
        <meta name="author" content="AFF Gym" />
        <meta property="og:title" content="AFF Gym - Premium Fitness Center | Rohini & Pitampura" />
        <meta property="og:description" content="Transform your body and mind at AFF Gym. Premium fitness center with expert trainers and world-class facilities." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://affgym.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AFF Gym - Premium Fitness Center" />
        <meta name="twitter:description" content="Transform your body and mind at AFF Gym. Premium fitness center with expert trainers." />
        <link rel="canonical" href="https://affgym.com" />
      </Helmet>
      <div className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Trainers />
        <Membership />
        <Testimonials />
        <Store />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App

