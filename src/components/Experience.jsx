import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experiences } from '../data/portfolioData'
import { FaCalendarAlt } from 'react-icons/fa'

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="py-16 bg-[#0d0d0d] text-white font-sans">
      <div className="max-w-5xl mx-auto px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#3ecfb2]" />
            <span className="text-[10px] tracking-[0.2em] text-[#3ecfb2] uppercase font-medium">Experience</span>
          </div>

          {/* Heading */}
          <h2 className="text-4xl font-bold mb-3">
            Experience &{' '}
            <span className="text-[#3ecfb2] italic font-serif font-normal">
              internships
            </span>
            .
          </h2>
          <p className="text-sm text-[#666] mb-12 max-w-md">
            Real-world roles where I built, shipped, and learned across full-stack and AI domains.
          </p>

          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#2a2a2a]" />

            <div className="flex flex-col gap-6 pl-10">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-[-26px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full z-10 flex items-center justify-center
                    ${index === 0
                      ? 'bg-[#3ecfb2]'
                      : 'bg-[#141414] border-2 border-[#3ecfb2]'
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full ${index === 0 ? 'bg-[#0d0d0d]' : 'bg-[#3ecfb2]'}`} />
                  </div>

                  {/* Card */}
                  <div className="bg-[#141414] border border-[#222] rounded-xl p-5 hover:border-[#3ecfb2]/30 transition-all duration-300">
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-sm font-bold text-white mb-0.5">{exp.role}</h3>
                        <p className="text-xs text-[#3ecfb2] font-medium">{exp.company}</p>
                      </div>
                     
                    </div>

                    {/* Description */}
                    <ul className="space-y-1.5 mb-3">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-xs text-[#777] flex items-start gap-2">
                          <span className="text-[#3ecfb2] mt-0.5">▸</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 bg-transparent border border-[#2a2a2a] rounded-full text-[11px] text-[#888] hover:border-[#3ecfb2]/40 hover:text-[#3ecfb2] transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience