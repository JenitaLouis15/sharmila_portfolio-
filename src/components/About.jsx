import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBrain, FaShieldAlt, FaServer, FaNetworkWired } from 'react-icons/fa'

const S = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

    :root {
      --bg:    #0b1210;
      --card:  #111c18;
      --border: rgba(255,255,255,0.07);
      --teal:  #1de9b6;
      --purple:#a78bfa;
      --text:  #e8efe9;
      --muted: #6b8c7a;
    }

    .about-section {
      background: var(--bg);
      padding: 2rem 2.5rem;
      min-height: 100vh;
      display: flex;
      align-items: center;
    }

    .about-label {
      display: flex;
      align-items: center;
      gap: .6rem;
      font-family: 'DM Sans', sans-serif;
      font-size: .58rem;
      font-weight: 500;
      letter-spacing: .2em;
      text-transform: uppercase;
      color: var(--teal);
      margin-bottom: 1rem;
    }
    .about-label::before {
      content: '';
      display: block;
      width: 22px;
      height: 1.5px;
      background: var(--teal);
      flex-shrink: 0;
    }

    .about-h1 {
      font-family: 'Syne', sans-serif;
      font-weight: 800;
      font-size: clamp(1.4rem, 3vw, 2.2rem);
      line-height: 1.1;
      letter-spacing: -.02em;
      color: var(--text);
      margin-bottom: .9rem;
    }
    .about-h1 .teal-italic {
      font-style: italic;
      color: var(--teal);
      font-weight: 800;
    }
    .about-h1 .purple-italic {
      font-style: italic;
      color: var(--purple);
      font-weight: 800;
    }

    .about-body {
      font-family: 'DM Sans', sans-serif;
      font-weight: 300;
      font-size: clamp(.72rem, 1.1vw, .82rem);
      color: var(--muted);
      line-height: 1.7;
      max-width: 580px;
      margin-bottom: 1.8rem;
    }

    .cards-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: .75rem;
    }
    @media (max-width: 900px) { .cards-grid { grid-template-columns: repeat(2,1fr); } }
    @media (max-width: 500px) { .cards-grid { grid-template-columns: 1fr; } }

    .spec-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 1.2rem 1.1rem 1.4rem;
      position: relative;
      cursor: default;
      transition: border-color .25s, box-shadow .25s, transform .3s cubic-bezier(.23,1,.32,1), background .25s;
    }
    .spec-card::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 15%;
      width: 70%;
      height: 1.5px;
      background: linear-gradient(90deg, transparent, rgba(29,233,182,.7), transparent);
      border-radius: 99px;
      opacity: 0;
      transition: opacity .3s;
    }
    .spec-card:hover {
      border-color: rgba(29,233,182,.6);
      box-shadow:
        0 0 0 1px rgba(29,233,182,.3),
        0 20px 60px rgba(0,0,0,.7),
        0 0 40px rgba(29,233,182,.18),
        inset 0 0 30px rgba(29,233,182,.06);
      transform: translateY(-8px) scale(1.02);
      background: #13221d;
    }
    .spec-card:hover::after {
      opacity: 1;
    }

    .card-num {
      position: absolute;
      top: .75rem; right: .9rem;
      font-family: 'DM Sans', sans-serif;
      font-size: .55rem;
      color: rgba(255,255,255,.15);
      letter-spacing: .05em;
    }

    .icon-circle {
      width: 38px; height: 38px;
      border-radius: 9px;
      background: rgba(29,233,182,.1);
      border: 1px solid rgba(29,233,182,.2);
      display: flex; align-items: center; justify-content: center;
      margin-bottom: 1rem;
      color: var(--teal);
      transition: background .25s, box-shadow .25s, border-color .25s, transform .25s;
    }
    .spec-card:hover .icon-circle {
      background: rgba(29,233,182,.25);
      box-shadow: 0 0 30px rgba(29,233,182,.35), 0 0 12px rgba(29,233,182,.2);
      border-color: rgba(29,233,182,.6);
      transform: scale(1.12);
    }

    .card-title {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      font-size: .82rem;
      color: var(--text);
      margin-bottom: .35rem;
      letter-spacing: -.01em;
      transition: color .25s;
    }
    .spec-card:hover .card-title {
      color: var(--teal);
    }

    .card-desc {
      font-family: 'DM Sans', sans-serif;
      font-weight: 300;
      font-size: .68rem;
      color: var(--muted);
      line-height: 1.45;
      transition: color .25s;
    }
    .spec-card:hover .card-desc {
      color: #9abfae;
    }
  `}</style>
)

const CARDS = [
  { num: '01', icon: <FaBrain size={17} />, title: 'Artificial Intelligence', desc: 'ML, deep learning & computer vision' },
  { num: '02', icon: <FaShieldAlt size={17} />, title: 'Cyber Security', desc: 'Threat detection & secure systems' },
  { num: '03', icon: <FaServer size={17} />, title: 'Backend Development', desc: 'FastAPI, REST, WebSockets' },
  { num: '04', icon: <FaNetworkWired size={17} />, title: 'Networking', desc: 'OSI, TCP/IP, client-server' },
]

const About = () => {
  // Remove triggerOnce: true so it triggers every time you scroll to it
  const [ref, inView] = useInView({ 
    triggerOnce: false,  // Changed to false for continuous effect
    threshold: 0.15,     // Slightly adjusted for smoother triggering
    rootMargin: "-30px 0px -30px 0px"
  })

  // Container variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.05,
        duration: 0.5
      }
    }
  }

  const childVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
    }
  }

  return (
    <>
      <S />
      <section id="about" className="about-section" ref={ref}>
        <motion.div 
          style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.div className="about-label" variants={childVariants}>About</motion.div>
          <motion.h2 className="about-h1" variants={childVariants}>
            Motivated builder, <span className="teal-italic">curious</span>
            <br />
            <span className="purple-italic">learner</span>
            <span style={{ color: 'var(--text)' }}>.</span>
          </motion.h2>
          <motion.p className="about-body" variants={childVariants}>
            Information Technology student at SRM Institute of Science and Technology with a strong
            foundation in full-stack development, AI, networking, and cyber security. I enjoy turning
            real-world problems into intelligent, scalable software.
          </motion.p>
          <motion.div className="cards-grid" variants={childVariants}>
            {CARDS.map((card, i) => (
              <motion.div
                key={card.num}
                className="spec-card"
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
                transition={{ duration: 0.65, delay: 0.3 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="card-num">{card.num}</span>
                <div className="icon-circle">{card.icon}</div>
                <div className="card-title">{card.title}</div>
                <div className="card-desc">{card.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </>
  )
}

export default About