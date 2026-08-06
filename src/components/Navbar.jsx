import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "../assets/pp.jpg";

const links = [
  { id: "home", label: "Home" },
  { id: "features", label: "About" },
  { id: "services", label: "Skills" },
  { id: "portfolio", label: "Work" },
  { id: "contact", label: "Contact" },
];

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
  else window.location.href = `/#${id}`;
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const current = links
        .map(({ id }) => document.getElementById(id))
        .findLast((s) => s && s.getBoundingClientRect().top <= 120);
      if (current) setActive(current.id);
    };
    onScroll(); // sync state to actual scroll position on mount (e.g. hash links, refresh)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed z-50 transition-all duration-500 ${
        scrolled
          ? "top-3 left-4 right-4 md:left-8 md:right-8"
          : "top-0 left-0 right-0"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto transition-all duration-500 ${
          scrolled
            ? "bg-black/90 backdrop-blur-xl rounded-2xl border border-white/8 px-5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
            : "bg-white rounded-2xl px-6 md:px-10 py-5 shadow-[0_2px_20px_rgba(0,0,0,0.06)]"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-[#BBAA51] to-[#e2d07a] opacity-0 group-hover:opacity-60 transition-opacity duration-300 blur-sm" />
              <img
                src={logoImage}
                alt="Ashim Poudel"
                className="relative w-9 h-9 rounded-full object-cover border border-[#BBAA51]/30"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[#BBAA51] font-bold text-sm tracking-wide">
                Ashim Poudel
              </span>
              <span className="text-[#BBAA51] text-[10px] tracking-[2px] uppercase">
                Developer
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map(({ id, label }) => (
              <a key={id} href={`/#${id}`} onClick={(e) => { e.preventDefault(); scrollTo(id); }} className="relative px-4 py-2 group">
                {active === id && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#BBAA51]/10 rounded-lg border border-[#BBAA51]/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 text-sm font-medium transition-colors duration-200 ${
                    active === id
                      ? "text-[#BBAA51]"
                      : scrolled
                      ? "text-[#94A3B8] group-hover:text-[#F1F5F9]"
                      : "text-[#1e2125]/70 group-hover:text-[#1e2125]"
                  }`}
                >
                  {label}
                </span>
              </a>
            ))}
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <motion.a
              href="/#contact"
              onClick={(e) => { e.preventDefault(); scrollTo("contact"); }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="hidden md:flex items-center gap-2 bg-[#BBAA51] hover:bg-[#A8973E] text-[#000000] font-semibold text-sm px-5 py-2.5 rounded-xl transition-colors duration-200"
            >
              Let's Talk
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </motion.a>

            {/* Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg border transition-colors duration-300 ${
                scrolled
                  ? "border-white/10 bg-black"
                  : "border-black/10 bg-white"
              }`}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`block w-4 h-0.5 rounded-full transition-colors duration-300 ${
                  scrolled ? "bg-[#F1F5F9]" : "bg-[#1e2125]"
                }`}
              />
              <motion.span
                animate={
                  menuOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.2 }}
                className={`block w-4 h-0.5 rounded-full transition-colors duration-300 ${
                  scrolled ? "bg-[#F1F5F9]" : "bg-[#1e2125]"
                }`}
              />
              <motion.span
                animate={
                  menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2 }}
                className={`block w-4 h-0.5 rounded-full transition-colors duration-300 ${
                  scrolled ? "bg-[#F1F5F9]" : "bg-[#1e2125]"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden mx-4 mt-2 bg-black/95 backdrop-blur-xl rounded-2xl border border-white/8 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          >
            <div className="p-4 flex flex-col gap-1">
              {links.map(({ id, label }, i) => (
                <motion.a
                  key={id}
                  href={`/#${id}`}
                  onClick={(e) => { e.preventDefault(); scrollTo(id); setMenuOpen(false); }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active === id
                      ? "bg-[#BBAA51]/10 text-[#BBAA51] border border-[#BBAA51]/20"
                      : "text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-white/5"
                  }`}
                >
                  {active === id && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#BBAA51]" />
                  )}
                  {label}
                </motion.a>
              ))}
              <div className="mt-2 pt-3 border-t border-white/5">
                <a
                  href="/#contact"
                  onClick={(e) => { e.preventDefault(); scrollTo("contact"); setMenuOpen(false); }}
                  className="flex items-center justify-center gap-2 w-full bg-[#BBAA51] hover:bg-[#A8973E] text-[#000000] font-semibold text-sm py-3 rounded-xl transition-colors"
                >
                  Let's Talk
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;