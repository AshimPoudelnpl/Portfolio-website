import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";
import HeroImage from "../assets/ashim1.png";

const roles = ["Full-Stack Developer.", "React Specialist.", "Problem Solver."];

const socials = [
  { icon: FaGithub, href: "https://github.com/AshimPoudelnpl", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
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
      t = setTimeout(() => setDeleting(true), 2000);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    else { setDeleting(false); setRoleIndex((i) => (i + 1) % roles.length); }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIndex]);

  return (
    <section id="home" className="min-h-screen bg-[#ecf0f3] border-b border-gray-200 pt-[72px] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 min-h-screen py-28 lg:py-0">

          {/* Left — content */}
          <div className="flex-1 w-full">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-semibold tracking-[3px] text-gray-400 uppercase mb-5"
            >
              Welcome to my world
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#1e2125] mb-4 leading-tight"
            >
              Hi, I'm <span className="text-[#BBAA51]">Ashim Poudel</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-6 text-xl sm:text-2xl font-semibold"
            >
              <span className="text-gray-400">a </span>
              <span className="text-[#BBAA51]">{displayed}</span>
              <span className="w-[2px] h-6 bg-[#BBAA51] animate-pulse inline-block" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-500 text-base leading-relaxed max-w-md mb-8"
            >
              I build clean, performant web applications with a focus on great user experience. Passionate about turning ideas into real products.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-4 mb-10"
            >
              <a
                href="#contact"
                className="px-7 py-3 bg-[#BBAA51] text-white text-sm font-semibold hover:bg-[#A8973E] transition-colors"
              >
                Hire Me
              </a>
              <a
                href="/src/assets/cv.pdf"
                download
                className="px-7 py-3 border border-gray-300 text-[#1e2125] text-sm font-semibold hover:border-[#BBAA51] hover:text-[#BBAA51] transition-colors"
              >
                Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3"
            >
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 border border-gray-300 flex items-center justify-center text-gray-500 hover:text-[#BBAA51] hover:border-[#BBAA51] transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right — image */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex-1 w-full flex justify-center lg:justify-end"
          >
            <img
              src={HeroImage}
              alt="Ashim Poudel"
              className="w-full md:w-64 lg:w-full object-contain lg:object-cover lg:object-top"
              style={{ height: "auto", maxHeight: "70vh" }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;


