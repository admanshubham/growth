import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Experience from './sections/Experience'
import Services from './sections/Services'
import LeadMagnet from './sections/LeadMagnet'
import Testimonials from './sections/Testimonials'
import BlogEngine from './sections/BlogEngine'
import Footer from './sections/Footer'
import './App.css'

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <AnimatePresence>
      {isLoaded && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen bg-background"
        >
          <Navigation />
          <main>
            <Hero />
            <Experience />
            <Services />
            <LeadMagnet />
            <Testimonials />
            <BlogEngine />
          </main>
          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default App
