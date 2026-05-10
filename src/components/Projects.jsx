import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

// Project data directly inside the component
const projectsData = [
  {
    title: "Cyber Threat Intelligence Platform",
    description: "An AI-powered platform for real-time threat detection and analysis using machine learning algorithms.",
    features: [
      "Real-time threat monitoring dashboard",
      "ML-based anomaly detection system",
      "Automated threat classification",
      "Interactive data visualization"
    ],
    tech: ["Python", "TensorFlow", "FastAPI", "React", "MongoDB"],
    
  },
  {
    title: "Video Anomaly Detection System",
    description: "Deep learning system that identifies suspicious activities in surveillance footage with high accuracy.",
    features: [
      "Real-time video processing pipeline",
      "Frame-by-frame anomaly scoring",
      "Alert generation system",
      "Historical data analysis"
    ],
    tech: ["Python", "OpenCV", "PyTorch", "Flask", "Redis"],
   
  }
]

const projectIcons = [
  // Shield icon for cyber threat project
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
  // Eye icon for anomaly detection
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="1.5">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>,
]

const Projects = () => {
  const [ref, inView] = useInView({ 
    triggerOnce: false,
    threshold: 0.1,
    rootMargin: "-30px 0px -30px 0px"
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  }

  const dropDownVariants = {
    hidden: { 
      opacity: 0, 
      y: -40,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.5, 
        ease: [0.22, 1, 0.36, 1],
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    }
  }

  const headerVariants = {
    hidden: { opacity: 0, y: -30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="projects" className="min-h-screen py-12 sm:py-16 md:py-20 bg-[#0d0d0d] text-white font-sans">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* Projects Heading */}
          
          {/* Projects that solve real problems - Sub section */}
          <motion.div variants={headerVariants} className="mb-8 sm:mb-12">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-6 h-px bg-[#3ecfb2]/50" />
              <span className="text-[9px] tracking-[0.15em] text-[#3ecfb2]/70 uppercase font-medium">Featured Work</span>
            </div>
            
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-2">
              Projects that{' '}
              <span className="text-[#3ecfb2] italic font-serif">solve real problems</span>
              .
            </h2>
            
            <p className="text-xs sm:text-sm text-[#666] max-w-lg leading-relaxed">
              A look at the systems I've built end-to-end — from data pipelines and ML models to APIs and dashboards.
            </p>
          </motion.div>

          {/* Project Cards */}
          <div className="flex flex-col gap-4 sm:gap-5">
            {projectsData.map((project, index) => (
              <motion.div
                key={index}
                variants={dropDownVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-[#141414] border border-[#222] rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-7 hover:border-[#3ecfb2]/25 transition-all duration-300 group"
              >
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  {/* Number + Icon */}
                  <div className="flex flex-row sm:flex-col items-center sm:items-center gap-3 sm:gap-3">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#3ecfb2]/20 leading-none font-serif">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#3ecfb2]/10 border border-[#3ecfb2]/20 flex items-center justify-center group-hover:bg-[#3ecfb2]/15 transition-colors">
                      {projectIcons[index] || projectIcons[0]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#666] mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-1.5 mb-4">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span className="text-[#3ecfb2] text-xs mt-0.5">•</span>
                          <span className="text-[11px] sm:text-xs text-[#777] leading-relaxed">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 sm:px-2.5 bg-transparent border border-[#2a2a2a] rounded-full text-[10px] sm:text-[11px] text-[#888] hover:border-[#3ecfb2]/40 hover:text-[#3ecfb2] transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                   
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View more projects link */}
          <motion.div 
            variants={headerVariants}
            className="text-center mt-10 sm:mt-12"
          >
           
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}

export default Projects