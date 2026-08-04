import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImage from "../assets/pp.jpg";

const links = [
  { id: "home", label: "HOME" },
  { id: "features", label: "ABOUT" },
  { id: "services", label: "SERVICES" },
  { id: "portfolio", label: "PORTFOLIO" },
  { id: "contact", label: "CONTACT" },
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
          ? "bg-[#ecf0f3]/90 backdrop-blur-md shadow-sm border-b border-gray-200"
          : "bg-[#ecf0f3]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex justify-between items-center">

        {/* Logo Section */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
            <img src={logoImage} alt="Logo" className="w-full h-full object-cover" />
          </div>
          <span className="text-xl font-bold tracking-wider text-[#1e2125]">
            ASHIM POUDEL
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative text-xs font-semibold tracking-wider transition-colors duration-200 ${
                active === id ? "text-[#0ea5e9]" : "text-[#3c3e41] hover:text-[#0ea5e9]"
              }`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#0ea5e9]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="text-xs font-semibold text-[#0ea5e9] px-5 py-2.5 rounded-lg border border-[#0ea5e9] hover:bg-[#0ea5e9] hover:text-white transition-colors"
          >
            HIRE ME
          </motion.a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-[#1e2125] p-2 rounded-lg border border-gray-200"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <motion.span animate={menuOpen ? { rotate: 45, y: 7 } : {}} className="block h-0.5 bg-current rounded-full" />
            <motion.span animate={menuOpen ? { opacity: 0 } : {}} className="block h-0.5 bg-current rounded-full" />
            <motion.span animate={menuOpen ? { rotate: -45, y: -7 } : {}} className="block h-0.5 bg-current rounded-full" />
          </div>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#ecf0f3] border-t border-gray-200"
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              {links.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`py-2 px-3 rounded-md text-xs font-bold tracking-wider transition-colors ${
                    active === id
                      ? "text-[#0ea5e9] bg-white/50"
                      : "text-[#3c3e41] hover:text-[#0ea5e9]"
                  }`}
                >
                  {label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 text-center text-xs font-semibold text-white py-3 rounded-lg bg-[#0ea5e9]"
              >
                HIRE ME
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
