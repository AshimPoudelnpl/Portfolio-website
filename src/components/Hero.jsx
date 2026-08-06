import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { HiOutlineCodeBracket } from "react-icons/hi2";
import { PiRocketLaunchLight, PiLightningLight, PiUsersThreeLight } from "react-icons/pi";
import HeroImage from "../assets/ashim1.png";

const roles = ["Full-Stack Developer.", "React Specialist.", "Problem Solver."];

const socials = [
  { icon: FaGithub, href: "https://github.com/AshimPoudelnpl", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
  { icon: FaFacebookF, href: "https://facebook.com", label: "Facebook" },
];

const features = [
  {
    icon: PiRocketLaunchLight,
    title: "Clean Code",
    desc: "Writing scalable, maintainable and efficient code.",
  },
  {
    icon: PiLightningLight,
    title: "Performance Focused",
    desc: "Building fast, optimized and user-friendly applications.",
  },
  {
    icon: PiUsersThreeLight,
    title: "Problem Solver",
    desc: "Turning complex problems into simple and elegant solutions.",
  },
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
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-2 mb-6 shadow-sm"
            >
              <span className="text-base">👋</span>
              <span className="text-xs font-semibold tracking-[2px] text-[#BBAA51] uppercase">
                Welcome to my world
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#1e2125] mb-4 leading-[1.1]"
            >
              Hi, I'm <span className="text-[#BBAA51]">Ashim Poudel</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-6 text-xl sm:text-2xl font-bold"
            >
              <HiOutlineCodeBracket className="text-[#BBAA51]" size={22} />
              <span className="text-[#BBAA51]">{displayed.split(" ")[0] || displayed}</span>
              <span className="text-[#1e2125]">
                {displayed.split(" ").slice(1).join(" ")}
              </span>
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
                href="/#contact"
                onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
                className="flex items-center gap-2 px-7 py-3 bg-[#BBAA51] text-white text-sm font-semibold rounded-md hover:bg-[#A8973E] transition-colors"
              >
                Hire Me <span aria-hidden>→</span>
              </a>
              <a
                href="/src/assets/cv.pdf"
                download
                className="flex items-center gap-2 px-7 py-3 bg-white text-[#1e2125] text-sm font-semibold rounded-md shadow-sm hover:text-[#BBAA51] transition-colors"
              >
                <span aria-hidden>↓</span> Download CV
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-[11px] font-semibold tracking-[2px] text-gray-400 uppercase mb-3">
                Find me on
              </p>
              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 bg-white rounded-md flex items-center justify-center text-gray-500 shadow-sm hover:text-[#BBAA51] transition-colors"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — image with decorative elements */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative flex-1 w-full flex justify-center lg:justify-end"
          >
            {/* dotted grid — top right */}
            <div
              className="hidden lg:grid absolute -top-6 right-6 grid-cols-5 gap-2 z-0"
              aria-hidden="true"
            >
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#BBAA51]/50" />
              ))}
            </div>

            {/* small ring accent */}
            <span
              className="hidden lg:block absolute top-16 left-2 w-4 h-4 rounded-full border-2 border-[#BBAA51] z-0"
              aria-hidden="true"
            />

            {/* dotted grid — bottom left, near laptop */}
            <div
              className="hidden lg:grid absolute bottom-24 left-0 grid-cols-4 gap-2 z-0"
              aria-hidden="true"
            >
              {Array.from({ length: 16 }).map((_, i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-300" />
              ))}
            </div>

            {/* squiggle — bottom right */}
            <svg
              className="hidden lg:block absolute bottom-6 right-0 z-0"
              width="70"
              height="16"
              viewBox="0 0 70 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 8c4-6 8-6 12 0s8 6 12 0 8-6 12 0 8 6 12 0 8-6 12 0"
                stroke="#BBAA51"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            {/* backdrop circle */}
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2 w-[85%] max-w-[420px] aspect-square bg-[#BBAA51]/10 rounded-full z-0"
              aria-hidden="true"
            />

            <img
              src={HeroImage}
              alt="Ashim Poudel"
              className="relative z-10 w-full md:w-64 lg:w-full object-contain lg:object-cover lg:object-top"
              style={{ height: "auto", maxHeight: "70vh" }}
            />
          </motion.div>

        </div>

        {/* Feature strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-16"
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="w-12 h-12 shrink-0 rounded-lg bg-[#BBAA51]/10 flex items-center justify-center">
                <Icon className="text-[#BBAA51]" size={22} />
              </div>
              <div>
                <h3 className="text-[#1e2125] font-semibold text-sm mb-1">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-2">{desc}</p>
                <span className="block w-6 h-[2px] bg-[#BBAA51]" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;