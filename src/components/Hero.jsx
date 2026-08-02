import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { HiArrowDown } from "react-icons/hi";
import HeroImage from "../assets/ashim.jpg";
import cv from "../assets/cv.pdf";

const roles = ["Full-Stack Developer", "React Specialist", "Node.js Engineer"];

const socials = [
  { icon: FaGithub, href: "https://github.com/AshimPoudelnpl", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/ashim-pdl-5576142a8/", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://www.instagram.com/ashim_pdl1/", label: "Instagram" },
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let t;
    if (!deleting && displayed.length < current.length)
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    else if (!deleting && displayed.length === current.length)
      t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    else { setDeleting(false); setRoleIndex((i) => (i + 1) % roles.length); }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0a0a0a] text-white flex items-center overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)`,
        backgroundSize: "32px 32px",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-green-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 pt-24 pb-20 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-14">

          {/* ── Left: Text ── */}
          <div className="flex-1 text-center md:text-left">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 border border-green-500/25 bg-green-500/5 text-green-400 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Available for work
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-4"
            >
              Hi, I'm{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                Ashim Poudel
              </span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42 }}
              className="flex items-center gap-1.5 justify-center md:justify-start mb-5 h-8"
            >
              <span className="text-lg md:text-xl font-medium text-gray-300">{displayed}</span>
              <span className="w-[2px] h-5 bg-green-400 rounded-full animate-pulse" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="text-gray-400 text-base leading-relaxed max-w-md mx-auto md:mx-0 mb-9"
            >
              I build clean, fast, and user-friendly web applications. Passionate about great code
              and great design — currently studying at{" "}
              <span className="text-gray-200 font-medium">Mahendra Multiple Campus, Nepalgunj</span>.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68 }}
              className="flex flex-wrap gap-3 justify-center md:justify-start mb-9"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03, boxShadow: "0 8px 30px rgba(74,222,128,0.25)" }}
                whileTap={{ scale: 0.97 }}
                className="bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold px-7 py-3 rounded-lg shadow-lg shadow-green-500/20 text-sm"
              >
                Contact Me
              </motion.a>
              <motion.a
                href={cv}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="border border-gray-700 hover:border-gray-500 bg-white/3 hover:bg-white/6 text-white font-semibold px-7 py-3 rounded-lg text-sm transition-all duration-200"
              >
                Download CV
              </motion.a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.82 }}
              className="flex items-center gap-1 justify-center md:justify-start"
            >
              <span className="text-xs text-gray-600 mr-2 uppercase tracking-wider">Follow</span>
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-gray-800 hover:border-green-500/40 bg-white/2 hover:bg-green-500/5 flex items-center justify-center text-gray-500 hover:text-green-400 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Photo ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
            className="relative shrink-0"
          >
            {/* Outer ring */}
            <div className="absolute -inset-3 rounded-full border border-dashed border-green-500/15 animate-spin-slow" />
            {/* Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-500/20 to-blue-500/20 blur-2xl scale-110" />
            {/* Photo */}
            <img
              src={HeroImage}
              alt="Ashim Poudel"
              className="relative w-52 h-52 md:w-64 md:h-64 rounded-full object-cover border-2 border-green-500/30 shadow-2xl shadow-green-500/10"
            />
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, type: "spring" }}
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap flex items-center gap-1.5 bg-[#111] border border-gray-800 text-xs font-medium text-gray-300 px-3 py-1.5 rounded-full shadow-xl"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Open to work
            </motion.div>
          </motion.div>

        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-600"
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <HiArrowDown size={14} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
