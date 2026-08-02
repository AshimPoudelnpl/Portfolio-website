import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const current = links
        .map(({ id }) => document.getElementById(id))
        .findLast((s) => s && s.getBoundingClientRect().top <= 100);
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5 shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          className="w-10 h-10 rounded-lg border border-green-500/40 bg-green-500/5 flex items-center justify-center text-sm font-bold text-green-400 hover:bg-green-500/10 hover:border-green-400/70 transition-all duration-200"
        >
          AP
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative text-sm font-medium pb-1 transition-colors duration-200 ${
                active === id ? "text-white" : "text-gray-500 hover:text-gray-200"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-green-400 to-blue-500"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Hire Me */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-blue-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-lg shadow-green-500/20"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-pulse" />
          Hire Me
        </motion.a>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-400 hover:text-white transition-colors p-1"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : {}} className="block h-0.5 bg-current rounded-full" />
            <motion.span animate={menuOpen ? { opacity: 0 } : {}} className="block h-0.5 bg-current rounded-full" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : {}} className="block h-0.5 bg-current rounded-full" />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#0a0a0a] border-t border-white/5"
          >
            <div className="px-6 py-5 flex flex-col gap-1">
              {links.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    active === id
                      ? "text-green-400 bg-green-500/8"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 text-center bg-gradient-to-r from-green-500 to-blue-500 text-white text-sm font-semibold py-3 rounded-lg"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
