import React, { useState, useEffect, createContext, useContext } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Education from './components/Education'

// Create Theme Context
export const ThemeContext = createContext()

// Loading Component
function Loading() {
  return (
    <div className="fixed inset-0 bg-[#0a0f0d] dark:bg-[#0a0f0d] flex flex-col items-center justify-center z-50">
      {/* Animated Logo */}
      <div className="relative mb-8">
        <div className="w-20 h-20 rounded-full border-4 border-emerald-500/30 border-t-emerald-500 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-emerald-400">S</span>
        </div>
      </div>
      
      {/* Loading Text */}
      <div className="text-center">
        <p className="text-white/80 text-sm tracking-wider mb-2">LOADING PORTFOLIO</p>
        <div className="flex gap-1 justify-center">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0s' }} />
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const [isDarkMode, setIsDarkMode] = useState(true)

  // Toggle theme function
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  // Apply theme to body
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
      document.body.classList.add('bg-[#0a0f0d]')
      document.body.classList.remove('bg-gray-50')
    } else {
      document.documentElement.classList.remove('dark')
      document.body.classList.add('bg-gray-50')
      document.body.classList.remove('bg-[#0a0f0d]')
    }
  }, [isDarkMode])

  useEffect(() => {
    // Simulate loading time (2 seconds)
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
      <div className={isDarkMode ? 'dark' : ''}>
        <Navbar />
        <Hero />
        <About />
        <Education/>
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Contact />
        
        {/* Footer */}
        <footer className={`py-6 text-center border-t transition-all duration-300 ${
          isDarkMode 
            ? 'border-white/10 text-gray-400' 
            : 'border-gray-200 text-gray-600 bg-gray-50'
        }`}>
          <p className="text-sm">
            © 2026 Sharmila Sugumar. Engineered with precision.
          </p>
        </footer>
      </div>
    </ThemeContext.Provider>
  )
}

export default App