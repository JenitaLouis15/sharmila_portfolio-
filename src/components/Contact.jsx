import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaEnvelope, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'

const Contact = () => {
  const [ref, inView] = useInView({ 
    triggerOnce: false,
    threshold: 0.1,
    rootMargin: "-30px 0px -30px 0px"
  })
  const formRef = useRef()
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    
    // Simulate sending (replace with actual emailjs later)
    setTimeout(() => {
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setStatus(''), 3000)
    }, 1000)
  }

  const socialItems = [
    { icon: FaEnvelope, url: "mailto:sharmila05oct@gmail.com", label: 'EMAIL', handle: 'sharmila05oct@gmail.com', external: false },
    { icon: FaGithub, url: "https://github.com/SharmilaSugumar", label: 'GITHUB', handle: 'SharmilaSugumar', external: true },
    { icon: SiLeetcode, url: "https://leetcode.com/SharmilaSugumar", label: 'LEETCODE', handle: 'SharmilaSugumar', external: true },
    { icon: SiHackerrank, url: "https://hackerrank.com/sharmila05oct", label: 'HACKERRANK', handle: 'sharmila05oct', external: true },
  ]

  // Scale and rotate transition
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.34, 1.2, 0.64, 1],
        staggerChildren: 0.08,
        delayChildren: 0.1
      }
    }
  }

  const scaleUpVariants = {
    hidden: { opacity: 0, scale: 0.85, rotateX: -15 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateX: 0,
      transition: { duration: 0.5, ease: [0.34, 1.2, 0.64, 1] }
    }
  }

  const popInVariants = {
    hidden: { opacity: 0, scale: 0.7, rotateY: -10 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      rotateY: 0,
      transition: { duration: 0.4, type: "spring", stiffness: 400, damping: 20 }
    }
  }

  return (
    <section id="contact" className="min-h-screen py-12 sm:py-16 md:py-20 bg-[#0d0d0d] text-white font-sans">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Label */}
          <motion.div variants={scaleUpVariants} className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#3ecfb2]" />
            <span className="text-[10px] tracking-[0.2em] text-[#3ecfb2] uppercase font-medium">Contact</span>
          </motion.div>

          {/* Heading */}
          <motion.h2 variants={scaleUpVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Let's build{' '}
            <span className="text-[#3ecfb2] italic font-serif font-normal">something</span>
            .
          </motion.h2>
          
          <motion.p variants={scaleUpVariants} className="text-xs sm:text-sm text-[#666] mb-6 sm:mb-8 md:mb-12 max-w-md">
            Open to internships, collaborative projects, and conversations about AI, security, and full-stack engineering.
          </motion.p>

          {/* Big CTA Card */}
          <motion.div 
            variants={popInVariants}
            className="relative rounded-2xl overflow-hidden bg-[#0f1f1a] border border-[#1a3530] mb-6 p-6 sm:p-8 md:p-12 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#3ecfb2]/10 via-transparent to-transparent pointer-events-none" />

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">
              Have an idea?{' '}
              <span className="text-[#3ecfb2] italic font-serif font-normal">Let's talk.</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#666] mb-6 sm:mb-8 max-w-md mx-auto">
              I'm always excited to collaborate on meaningful projects in AI, cyber security, and backend systems.
            </p>

            <motion.a
              href="mailto:sharmila05oct@gmail.com"
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(62,207,178,0.3)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2.5 bg-[#3ecfb2] text-[#0d0d0d] font-semibold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-full hover:bg-[#2ebfa2] transition-all duration-300"
            >
              <FaEnvelope size={12} />
              <span className="truncate">sharmila05oct@gmail.com</span>
            </motion.a>

            {/* Social Link Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-6 sm:mt-8 md:mt-10">
              {socialItems.map((item, i) => (
                <motion.a
                  key={i}
                  href={item.url}
                  target={item.external ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  variants={popInVariants}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 text-left hover:border-[#3ecfb2]/40 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[8px] sm:text-[9px] md:text-[10px] tracking-widest text-[#555] uppercase">{item.label}</span>
                    {item.external ? (
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="2.5" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <path d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    ) : (
                      <item.icon size={10} className="text-[#3ecfb2]" />
                    )}
                  </div>
                  <p className="text-[10px] sm:text-xs text-white font-medium truncate">{item.handle}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>

          </motion.div>
      </div>
    </section>
  )
}

export default Contact