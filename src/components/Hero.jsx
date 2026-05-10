import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaGithub } from 'react-icons/fa'
import { SiLeetcode, SiHackerrank } from 'react-icons/si'

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Syne+Mono&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

    :root {
      --bg:      #0a0f0d;
      --border:  rgba(255,255,255,0.07);
      --teal:    #1de9b6;
      --teal2:   #00c896;
      --purple:  #a78bfa;
      --text:    #e8f0ec;
      --muted:   #4a6358;
      --muted2:  #6b8c7a;
      --green:   #22c55e;
      --yellow:  #fbbf24;
      --red:     #f87171;
      --string:  #86efac;
      --fn:      #93c5fd;
      --num:     #fcd34d;
      --fd: 'Syne', sans-serif;
      --fb: 'DM Sans', sans-serif;
      --fm: 'Syne Mono', monospace;
    }

    html, body {
      background: var(--bg);
      color: var(--text);
      font-family: 'DM Sans', sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--muted); border-radius: 2px; }

    #home * { box-sizing: border-box; }

    #home h1, #home h2, #home h3, #home p {
      margin: 0;
      padding: 0;
    }

    .hero-badge {
      display: inline-flex; align-items: center; gap: 5px;
      border: 1px solid rgba(29,233,182,.3); border-radius: 999px;
      padding: .25rem .75rem; background: rgba(29,233,182,.06);
      font-family: 'DM Sans', sans-serif; font-size: .7rem; font-weight: 400;
      color: var(--teal); letter-spacing: .01em;
    }

    .btn-primary {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--teal); color: var(--bg);
      font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: .8rem;
      padding: .6rem 1.4rem; border-radius: 999px; text-decoration: none;
      transition: background .25s, box-shadow .25s, transform .2s;
      letter-spacing: .02em; border: none; cursor: pointer;
    }
    .btn-primary:hover {
      background: var(--teal2);
      box-shadow: 0 0 36px rgba(29,233,182,.4);
      transform: translateY(-2px);
    }

    .btn-secondary {
      display: inline-flex; align-items: center; gap: 6px;
      background: transparent; color: var(--text);
      border: 1px solid rgba(255,255,255,.15);
      font-family: 'DM Sans', sans-serif; font-weight: 400; font-size: .8rem;
      padding: .6rem 1.4rem; border-radius: 999px; text-decoration: none;
      transition: border-color .25s, background .25s, transform .2s;
      cursor: pointer;
    }
    .btn-secondary:hover {
      border-color: rgba(255,255,255,.4);
      background: rgba(255,255,255,.04);
      transform: translateY(-2px);
    }

    .social-link {
      display: flex; align-items: center; gap: 5px;
      font-family: 'Syne Mono', monospace; font-size: .6rem; letter-spacing: .12em;
      text-transform: uppercase; color: var(--muted2); text-decoration: none;
      transition: color .25s;
    }
    .social-link:hover { color: var(--teal); }

    .code-window {
      background: #0d1a14;
      border: 1px solid rgba(29,233,182,.12);
      border-radius: 12px;
      overflow: hidden;
      box-shadow:
        0 32px 80px rgba(0,0,0,.7),
        0 0 0 1px rgba(255,255,255,.04),
        inset 0 1px 0 rgba(255,255,255,.05);
      backdrop-filter: blur(2px);
    }
    .code-titlebar {
      display: flex; align-items: center; gap: 6px;
      padding: .6rem 1rem;
      background: rgba(255,255,255,.03);
      border-bottom: 1px solid rgba(255,255,255,.05);
    }

    .grid-bg {
      position: absolute; inset: 0; z-index: 0;
      background-image:
        linear-gradient(rgba(29,233,182,.015) 1px, transparent 1px),
        linear-gradient(90deg, rgba(29,233,182,.015) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    @keyframes blob-drift {
      0%,100% { transform: translate(0,0) scale(1); }
      33%      { transform: translate(30px,-20px) scale(1.04); }
      66%      { transform: translate(-20px,15px) scale(.97); }
    }
    .blob  { animation: blob-drift 14s ease-in-out infinite; }
    .blob2 { animation: blob-drift 18s ease-in-out infinite reverse; }

    @keyframes scroll-drop {
      0%   { opacity:1; transform:translateY(0); }
      100% { opacity:0; transform:translateY(8px); }
    }
    .scroll-dot { animation: scroll-drop 1.5s ease-in-out infinite; }

    /* Code window floating animation - Slow and smooth */
    @keyframes float-code {
      0%, 100% { 
        transform: translateY(0px) rotate(0deg);
      }
      50% { 
        transform: translateY(-12px) rotate(1deg);
      }
    }
    .floating-code {
      animation: float-code 6s ease-in-out infinite;
    }

    @media (max-width: 968px) {
      .hero-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
      .code-col  { display: flex !important; justify-content: center; margin-top: 1rem; }
      .code-window { max-width: 100% !important; }
    }

    @media (max-width: 640px) {
      .hero-badge { font-size: .6rem; padding: .2rem .6rem; }
      .btn-primary, .btn-secondary { padding: .5rem 1.2rem; font-size: .7rem; }
      .social-link { font-size: .5rem; }
    }

    #home h1 {
      font-family: 'Syne', sans-serif !important;
      font-weight: 800 !important;
      font-size: clamp(1.6rem, 4vw, 3rem) !important;
      line-height: 1.2 !important;
      letter-spacing: -.02em !important;
    }
  `}</style>
)

const CODE_LINES = [
  { tokens: [{ t:'class', c:'keyword' }, { t:' Developer', c:'fn' }, { t:':', c:'text' }] },
  { tokens: [] },
  { tokens: [{ t:'    name',  c:'fn' }, { t:' = ', c:'text' }, { t:'"Sharmila S"', c:'string' }] },
  { tokens: [{ t:'    role',  c:'fn' }, { t:' = ', c:'text' }, { t:'"IT Student"', c:'string' }] },
  { tokens: [{ t:'    stack', c:'fn' }, { t:' = [', c:'text' }, { t:'"FastAPI"', c:'string' }, { t:', ', c:'text' }] },
  { tokens: [{ t:'             ', c:'text' }, { t:'"React"', c:'string' }, { t:', ', c:'text' }, { t:'"YOLOv8"', c:'string' }, { t:']', c:'text' }] },
  { tokens: [{ t:'    cgpa',  c:'fn' }, { t:' = ', c:'text' }, { t:'8.92', c:'num' }] },
  { tokens: [] },
  { tokens: [{ t:'    def ', c:'keyword' }, { t:'focus', c:'fn' }, { t:'(self):', c:'text' }] },
  { tokens: [{ t:'        return [', c:'text' }, { t:'"AI"', c:'string' }, { t:', ', c:'text' }] },
  { tokens: [{ t:'                ', c:'text' }, { t:'"Cyber Security"', c:'string' }, { t:', ', c:'text' }] },
  { tokens: [{ t:'                ', c:'text' }, { t:'"Backend"', c:'string' }, { t:']', c:'text' }] },
]

const COLOR_MAP = {
  keyword: 'var(--teal)',
  fn:      'var(--fn)',
  string:  'var(--string)',
  num:     'var(--num)',
  text:    'var(--text)',
}

const CodeWindow = () => {
  const [visible, setVisible] = useState(0)
  const [blink,   setBlink]   = useState(true)

  useEffect(() => {
    if (visible < CODE_LINES.length) {
      const t = setTimeout(() => setVisible(v => v + 1), 70)
      return () => clearTimeout(t)
    }
  }, [visible])

  useEffect(() => {
    const t = setInterval(() => setBlink(b => !b), 530)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="code-window floating-code" style={{ width:'100%', maxWidth:450 }}>
      <div className="code-titlebar">
        <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--red)'    }}/>
        <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--yellow)' }}/>
        <div style={{ width:10, height:10, borderRadius:'50%', background:'var(--green)'  }}/>
        <span style={{ marginLeft:6, fontFamily:'var(--fm)', fontSize:'.65rem', color:'var(--muted2)' }}>
          ~/sharmila.py
        </span>
      </div>
      <div style={{ 
        padding: '1rem 1.2rem', 
        minHeight: 260,
        fontFamily: 'var(--fm)', 
        fontSize: '.7rem', 
        lineHeight: 1.7,
        overflowX: 'auto'
      }}>
        {CODE_LINES.slice(0, visible).map((line, li) => (
          <div key={li} style={{ display:'flex', alignItems:'center', whiteSpace:'pre', flexWrap:'wrap' }}>
            {line.tokens.length === 0
              ? <span>&nbsp;</span>
              : line.tokens.map((tok, ti) => (
                  <span key={ti} style={{ color: COLOR_MAP[tok.c] || 'var(--text)' }}>{tok.t}</span>
                ))
            }
            {li === visible - 1 && (
              <span style={{
                display:'inline-block', width:2, height:'1em',
                background: blink ? 'var(--teal)' : 'transparent',
                marginLeft:1, verticalAlign:'text-bottom', borderRadius:1,
              }}/>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

const Hero = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const resize = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const pts = Array.from({ length: 20 }, () => ({
      x:  Math.random() * canvas.width,
      y:  Math.random() * canvas.height,
      r:  Math.random() * 1.2 + .3,
      vx: (Math.random() - .5) * .15,
      vy: (Math.random() - .5) * .15,
    }))

    let id
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pts.forEach(p => {
        p.x = (p.x + p.vx + canvas.width)  % canvas.width
        p.y = (p.y + p.vy + canvas.height) % canvas.height
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(29,233,182,.1)'
        ctx.fill()
      })
      id = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <GlobalStyles />

      <section
        id="home"
        style={{
          position: 'relative',
          minHeight: '100svh',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          background: 'var(--bg)',
          fontFamily: "'DM Sans', sans-serif",
          paddingTop: '80px', // Add space for navbar on all devices
        }}
      >
        <div className="grid-bg"/>
        <canvas
          ref={canvasRef}
          style={{ position:'absolute', inset:0, width:'100%', height:'100%',
            pointerEvents:'none', zIndex:0 }}
        />
        <div className="blob" style={{
          position:'absolute', top:'-15%', left:'-10%',
          width:400, height:400, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(29,233,182,.08) 0%, transparent 70%)',
          filter:'blur(80px)', zIndex:0, pointerEvents:'none',
        }}/>
        <div className="blob2" style={{
          position:'absolute', bottom:'-10%', right:'30%',
          width:350, height:350, borderRadius:'50%',
          background:'radial-gradient(circle, rgba(167,139,250,.05) 0%, transparent 70%)',
          filter:'blur(80px)', zIndex:0, pointerEvents:'none',
        }}/>

        <div style={{
          maxWidth: 1100, margin: '0 auto',
          padding: 'clamp(1rem, 4vw, 2rem) clamp(1rem, 4vw, 2rem)',
          position: 'relative', zIndex: 1, width: '100%',
        }}>
          <div
            className="hero-grid"
            style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem', alignItems:'center' }}
          >

            {/* LEFT */}
            <div>
              <motion.div
                initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:.6, delay:.1, ease:[.22,1,.36,1] }}
                style={{ marginBottom:'1.2rem' }}
              >
                <span className="hero-badge">
                  <span style={{
                    width:5, height:5, borderRadius:'50%',
                    background:'var(--teal)', boxShadow:'0 0 6px var(--teal)',
                    display:'inline-block', flexShrink:0,
                  }}/>
                  Available for internships &amp; collaborations
                </span>
              </motion.div>

              <div style={{ marginBottom:'1rem' }}>
                <motion.h1
                  initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
                  transition={{ duration:.75, delay:.2, ease:[.22,1,.36,1] }}
                  style={{
                    fontFamily:"'Syne', sans-serif",
                    fontWeight: 800,
                    fontSize: 'clamp(1.8rem, 4vw, 3rem)',
                    lineHeight: 1.2,
                    letterSpacing: '-.02em',
                    margin: 0,
                  }}
                >
                  <span style={{ color:'var(--text)' }}>Hi, I'm </span>
                  <span style={{ color:'var(--teal)' }}>Sharmila</span>
                </motion.h1>

                <motion.div
                  initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }}
                  transition={{ duration:.75, delay:.3, ease:[.22,1,.36,1] }}
                >
                  <h1 style={{
                    fontFamily:"'Syne', sans-serif",
                    fontWeight: 300,
                    fontSize: 'clamp(1.4rem, 3.5vw, 2.5rem)',
                    lineHeight: 1.2,
                    letterSpacing: '-.02em',
                    color: 'var(--text)',
                    margin: 0,
                  }}>
                    I build{' '}
                    <em style={{ fontStyle:'italic', fontWeight:300, color:'var(--teal)' }}>intelligent</em>
                    ,{' '}
                    <em style={{ fontStyle:'italic', fontWeight:300, color:'var(--purple)' }}>secure systems</em>
                  </h1>
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:.7, delay:.42, ease:[.22,1,.36,1] }}
                style={{
                  fontFamily:"'DM Sans', sans-serif",
                  fontWeight: 100,
                  fontSize: 'clamp(.75rem, 1.5vw, .85rem)',
                  color: 'var(--muted2)',
                  lineHeight: 1.6,
                  marginBottom: '1.5rem',
                  maxWidth: 450,
                }}
              >
                Information Technology student crafting full-stack applications powered by{' '}
                <strong style={{ color:'var(--text)', fontWeight:600 }}>AI</strong> ,{' '}
                <strong style={{ color:'var(--text)', fontWeight:600 }}>computer vision</strong>, and{' '}
                <strong style={{ color:'var(--text)', fontWeight:600 }}>cyber security</strong>.
              </motion.p>

              <motion.div
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:.7, delay:.54, ease:[.22,1,.36,1] }}
                style={{ display:'flex', flexWrap:'wrap', gap:'0.8rem', marginBottom:'2rem' }}
              >
                <a
                  href="#projects"
                  className="btn-primary"
                  onClick={e => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' }) }}
                >
                  <span style={{ fontSize:'0.85rem' }}>{'</>'}</span>
                  {'View my work \u2192'}
                </a>
                
                <a
                  href="#contact"
                  className="btn-secondary"
                  onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' }) }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M2 3h12a1 1 0 011 1v8a1 1 0 01-1 1H2a1 1 0 01-1-1V4a1 1 0 011-1z"
                      stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/>
                    <path d="M1 4l7 5 7-5" stroke="currentColor" strokeWidth="1.3"/>
                  </svg>
                  Get in touch
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity:0 }} animate={{ opacity:1 }}
                transition={{ duration:.7, delay:.7, ease:[.22,1,.36,1] }}
                style={{ display:'flex', alignItems:'center', gap:'1rem', flexWrap:'wrap' }}
              >
                <span style={{
                  fontFamily:"'Syne Mono', monospace",
                  fontSize: '.5rem',
                  letterSpacing: '.18em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}>
                  Find me on
                </span>
                <div style={{ width:25, height:1, background:'var(--muted)' }}/>
                <a href="https://github.com/SharmilaSugumar"
                  target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaGithub size={12}/>
                </a>
                <a href="https://leetcode.com/SharmilaSugumar"
                  target="_blank" rel="noopener noreferrer" className="social-link">
                  <SiLeetcode size={11}/>
                  <span>LeetCode</span>
                </a>
                <a href="https://www.hackerrank.com/sharmila05oct"
                  target="_blank" rel="noopener noreferrer" className="social-link">
                  <SiHackerrank size={11}/>
                  <span>HackerRank</span>
                </a>
              </motion.div>
            </div>

            {/* RIGHT - Code Window with smooth floating animation */}
            <motion.div
              className="code-col"
              initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }}
              transition={{ duration:.85, delay:.35, ease:[.22,1,.36,1] }}
              style={{ display:'flex', justifyContent:'center' }}
            >
              <CodeWindow />
            </motion.div>

          </div>
        </div>
      </section>
    </>
  )
}

export default Hero