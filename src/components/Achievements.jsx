import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const Achievements = () => {
  const [ref, inView] = useInView({ 
    triggerOnce: false,
    threshold: 0.1,
    rootMargin: "-30px 0px -30px 0px"
  })

  // Hardcoded achievements data
  const achievements = [
    {
      icon: "🏆",
      title: "HackQuest 2K26",
      organization: "SRM Institute",
      description: "Ranked 78th out of 336 participants in competitive hackathon",
      date: "2026"
    },
    {
      icon: "🎓",
      title: "Generative AI Workshop",
      organization: "NIT Trichy",
      description: "Completed advanced workshop on Agentic & Generative AI technologies",
      date: "2025"
    },
    {
      icon: "🤖",
      title: "AI Tools Workshop",
      organization: "IIT Madras Research Park",
      description: "Hands-on training with cutting-edge AI tools and frameworks",
      date: "2025"
    }
  ]

  // Hardcoded certifications data
  const certifications = [
    "Python for Data Science — Infosys Springboard",
    "Machine Learning Fundamentals — Infosys Springboard",
    "Full Stack Development — Infosys Springboard",
    "Cyber Security Essentials — Cisco",
    "React.js Certification — FreeCodeCamp",
    "Deep Learning Specialization — Coursera"
  ]

  const certGroups = [
    {
      org: 'Infosys Springboard',
      color: '#3ecfb2',
      items: certifications.filter(c => c.includes('Infosys')).map(c => c.replace(' — Infosys Springboard', '')),
    },
    {
      org: 'Other Credentials',
      color: '#3ecfb2',
      items: certifications.filter(c => !c.includes('Infosys')).map(c => {
        const parts = c.split(' — ')
        return parts[0]
      }),
    },
  ]

  // 3D Flip transition (unique to this page)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  }

  // Flip from left with 3D effect
  const flipInLeft = {
    hidden: { opacity: 0, rotateY: -90, transformOrigin: "left center" },
    visible: { 
      opacity: 1, 
      rotateY: 0,
      transition: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] }
    }
  }

  // Flip from right with 3D effect
  const flipInRight = {
    hidden: { opacity: 0, rotateY: 90, transformOrigin: "right center" },
    visible: { 
      opacity: 1, 
      rotateY: 0,
      transition: { duration: 0.6, ease: [0.68, -0.55, 0.265, 1.55] }
    }
  }

  // Zoom with blur for achievement cards
  const zoomBlurVariants = {
    hidden: { opacity: 0, scale: 0.6, filter: "blur(10px)" },
    visible: { 
      opacity: 1, 
      scale: 1, 
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  // Simple fade up for headers
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  }

  return (
    <section id="certifications" className="min-h-screen py-12 sm:py-16 md:py-20 bg-[#0d0d0d] text-white font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Label */}
          <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#3ecfb2]" />
            <span className="text-[10px] tracking-[0.2em] text-[#3ecfb2] uppercase font-medium">Credentials</span>
          </motion.div>

          {/* Heading */}
          <motion.h2 variants={fadeUpVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
            Achievements &{' '}
            <span className="text-[#3ecfb2] italic font-serif font-normal">certifications</span>
            .
          </motion.h2>
          
          <motion.p variants={fadeUpVariants} className="text-xs sm:text-sm text-[#666] mb-6 sm:mb-8 md:mb-12 max-w-md">
            Milestones earned through competitions, workshops, and continuous learning across AI and full-stack development.
          </motion.p>

          {/* Achievements Section */}
          <motion.div variants={fadeUpVariants} className="mb-8 sm:mb-10 md:mb-12">
            <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-[#555] mb-4 font-medium">Key Achievements</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {achievements.map((item, i) => (
                <motion.div
                  key={i}
                  variants={zoomBlurVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#141414] border border-[#222] rounded-xl p-4 sm:p-5 hover:border-[#3ecfb2]/40 transition-all duration-300"
                >
                  <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{item.icon}</div>
                  <h4 className="text-sm sm:text-base font-bold text-white mb-1">{item.title}</h4>
                  {item.organization && (
                    <p className="text-[10px] sm:text-[11px] text-[#3ecfb2] mb-1.5 font-medium">{item.organization}</p>
                  )}
                  <p className="text-[10px] sm:text-xs text-[#666] leading-relaxed">{item.description}</p>
                  <div className="mt-3 pt-3 border-t border-[#1f1f1f]">
                    <span className="text-[9px] sm:text-[10px] text-[#444]">{item.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Section */}
          <motion.div variants={fadeUpVariants}>
            <h3 className="text-[10px] sm:text-xs uppercase tracking-[0.15em] text-[#555] mb-4 font-medium">Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certGroups.map((group, gi) => (
                <motion.div
                  key={gi}
                  variants={gi === 0 ? flipInLeft : flipInRight}
                  whileHover={{ y: -3 }}
                  className="bg-[#141414] border border-[#222] rounded-xl p-4 sm:p-5 hover:border-[#3ecfb2]/40 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#3ecfb2]" />
                    <span className="text-[11px] sm:text-xs font-bold text-[#3ecfb2]">{group.org}</span>
                  </div>
                  <ul className="space-y-2 sm:space-y-2.5">
                    {group.items.map((cert, ci) => (
                      <li key={ci} className="flex items-start gap-2">
                        <span className="text-[#3ecfb2] text-[10px] sm:text-xs mt-0.5">▸</span>
                        <span className="text-[10px] sm:text-xs text-[#888] leading-relaxed">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default Achievements