import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },

  { href: "#certifications", label: "Credentials" },
  { href: "#contact", label: "Contact" },
];

const navLinkClass = "relative text-white/80 text-sm transition-colors hover:text-emerald-400";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `
      .nav-link-item::after {
        content: '';
        position: absolute;
        left: 50%;
        bottom: -4px;
        width: 0;
        height: 2px;
        background: #10b981;
        transition: width 0.3s ease;
        transform: translateX(-50%);
      }
      .nav-link-item:hover::after {
        width: 80%;
      }
    `;
    document.head.appendChild(styleEl);
    return () => document.head.removeChild(styleEl);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (href) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0a0f0d]/95 backdrop-blur-md border-b border-emerald-500/20 shadow-lg"
            : "bg-[#0a0f0d]/80 backdrop-blur-sm border-b border-emerald-500/10"
        }`}
      >
        <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4">
          {/* Logo - Left side */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            className="flex items-center gap-2 text-base font-semibold tracking-tight text-white group z-50 relative"
          >
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-500/10 text-sm text-emerald-400 transition-all group-hover:scale-105">
              S
            </div>
            <span className="text-sm sm:text-base">Sharmila S.</span>
          </a>

          {/* Desktop Navigation - Center */}
          <ul className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`${navLinkClass} nav-link-item`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Contact Button - Hidden on mobile */}
          <a
            href="mailto:sharmila05oct@gmail.com"
            className="hidden md:inline-flex items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm text-white transition-all hover:bg-emerald-500 hover:border-emerald-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            Let's talk
          </a>

          {/* Mobile Menu Button - Only on mobile, visible and on the right */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-white hover:bg-emerald-500/30 transition-all z-50"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Progress Bar */}
        <div className="h-[2px] w-full bg-emerald-500/10">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 md:hidden"
            />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-64 bg-[#0a0f0d] border-l border-emerald-500/20 shadow-2xl z-50 md:hidden"
            >
              <div className="flex flex-col pt-20 pb-8 px-6">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="py-3 text-white/80 text-base hover:text-emerald-400 transition-colors border-b border-white/10"
                  >
                    {link.label}
                  </a>
                ))}
                
                <a
                  href="mailto:sharmila05oct@gmail.com"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm text-white transition-all hover:bg-emerald-500 hover:border-emerald-500"
                >
                  Let's talk
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Nav;