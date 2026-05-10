import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Education() {
  const [ref, inView] = useInView({ 
    triggerOnce: false,
    threshold: 0.1,
    rootMargin: "-30px 0px -30px 0px"
  })

  // Staggered container variants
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

  // Slide from right animation for each item
  const slideInRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  // Slide from left animation for timeline items
  const slideInLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <section id="education" className="min-h-screen bg-[#0d0d0d] text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        {/* Header - slides from right */}
        <motion.h1 
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 md:mb-10"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          Education &{" "}
          <span className="text-[#3ecfb2] italic font-serif font-normal">
            milestones
          </span>
          .
        </motion.h1>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8" ref={ref}>
          {/* Left Column - Education Timeline */}
          <motion.div 
            className="flex-1 flex flex-col gap-4 relative pl-6 sm:pl-8"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* Vertical timeline line */}
            <div className="absolute left-[10px] sm:left-[14px] top-2 bottom-2 w-px bg-[#2a2a2a]" />

            {/* SRM Institute */}
            <motion.div variants={slideInLeft} className="relative">
              <div className="absolute left-[-22px] sm:left-[-26px] top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#3ecfb2] flex items-center justify-center z-10">
                <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="3">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
                <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                  SRM Institute of Science and Technology
                </h2>
                <p className="text-[10px] sm:text-xs text-[#777] mb-1">B.Tech — Information Technology</p>
                <p className="text-[10px] sm:text-xs font-medium text-[#3ecfb2]">
                  2023 – 2027 · CGPA 8.92 / 10
                </p>
              </div>
            </motion.div>

            {/* Girls Higher Secondary School */}
            <motion.div variants={slideInLeft} className="relative">
              <div className="absolute left-[-22px] sm:left-[-26px] top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#141414] border-2 border-[#3ecfb2] flex items-center justify-center z-10">
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="2.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
                <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                  The Girls Higher Secondary School
                </h2>
                <p className="text-[10px] sm:text-xs text-[#777] mb-1">HSC — State Board</p>
                <p className="text-[10px] sm:text-xs font-medium text-[#3ecfb2]">2023 · 73%</p>
              </div>
            </motion.div>

            {/* Kalaivaani Matriculation School */}
            <motion.div variants={slideInLeft} className="relative">
              <div className="absolute left-[-22px] sm:left-[-26px] top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#141414] border-2 border-[#3ecfb2] flex items-center justify-center z-10">
                <svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="2.5">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <div className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
                <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                  Kalaivaani Matriculation School
                </h2>
                <p className="text-[10px] sm:text-xs text-[#777] mb-1">SSLC — State Board</p>
                <p className="text-[10px] sm:text-xs font-medium text-[#3ecfb2]">2021 · 66.6%</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Milestones */}
          <motion.div 
            className="flex-1 flex flex-col gap-3 sm:gap-4"
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {/* HackQuest */}
            <motion.div variants={slideInRight} className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
              <div className="mb-1.5 sm:mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="2">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1">
                HackQuest 2K26 Hackathon
              </h2>
              <p className="text-[10px] sm:text-xs text-[#777] leading-relaxed">
                Ranked{" "}
                <span className="text-[#3ecfb2] font-semibold">78</span>
                {" / "}
                <span className="text-[#3ecfb2] font-semibold">336</span>{" "}
                participants — built innovative solutions.
              </p>
            </motion.div>

            {/* Workshops & Events */}
            <motion.div variants={slideInRight} className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
              <div className="mb-1.5 sm:mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3ecfb2" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1.5 sm:mb-2">
                Workshops &amp; Events
              </h2>
              <ul className="space-y-1 text-[10px] sm:text-xs text-[#777]">
                <li className="flex items-start gap-1.5 sm:gap-2">
                  <span className="text-[#3ecfb2] text-[8px] sm:text-[10px] mt-0.5">▸</span>
                  <span>Agentic &amp; Generative AI Workshop — NIT Trichy</span>
                </li>
                <li className="flex items-start gap-1.5 sm:gap-2">
                  <span className="text-[#3ecfb2] text-[8px] sm:text-[10px] mt-0.5">▸</span>
                  <span>AI Tools Workshop — IIT Madras Research Park</span>
                </li>
              </ul>
            </motion.div>

            {/* Languages */}
            <motion.div variants={slideInRight} className="bg-[#141414] border border-[#222] rounded-lg sm:rounded-xl p-3 sm:p-4 md:p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
              <h2 className="text-xs sm:text-sm font-bold text-white mb-1">Languages</h2>
              <p className="text-[10px] sm:text-xs text-[#777]">
                English (Professional) · Tamil (Native)
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}