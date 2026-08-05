import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import ProjectImage1 from "../assets/Projects/AnganSewa-Service Management site.png";
import ProjectImage2 from "../assets/Projects/School Management System(SCMS).png";
import ProjectImage3 from "../assets/Projects/Hospital Management System.png";

const projects = [
  {
    id: 1,
    name: "Angan Sewa-A service management platform",
    desc: "Connecting homes with trusted service providers — a full-stack service management platform.",
    tech: ["React", "Node.js", "MongoDB"],
    image: ProjectImage1,
    live: "https://agan-sewa-connecting-homes-with-tru.vercel.app/",
    github: "https://github.com/AshimPoudelnpl",
  },
  {
    id: 2,
    name: "Western Secondary School",
    desc: "A school management system with student records, notices, and admin dashboard.",
    tech: ["React", "Tailwind CSS"],
    image: ProjectImage2,
    live: "https://westernsecondaryschool1.vercel.app/",
    github: "https://github.com/AshimPoudelnpl",
  },
  {
    id: 3,
    name: "Swastik Hospital Management System",
    desc: "A modern, responsive web application built with clean UI and smooth interactions.",
    tech: ["React", "Tailwind CSS"],
    image: ProjectImage3,
    live: "https://swastik-lilac.vercel.app/",
    github: "https://github.com/AshimPoudelnpl",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" ref={ref} className="bg-[#ecf0f3] py-24 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-[#BBAA51] text-xs font-semibold tracking-[2px] uppercase mb-2">Portfolio</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e2125]">My Projects</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-white rounded-xl border border-gray-100 overflow-hidden hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white text-[#1e2125] hover:text-[#BBAA51] flex items-center justify-center transition-colors"
                    aria-label="View on GitHub"
                  >
                    <FaGithub size={18} />
                  </a>
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white text-[#1e2125] hover:text-[#BBAA51] flex items-center justify-center transition-colors"
                    aria-label="View Live"
                  >
                    <FaExternalLinkAlt size={15} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <span className="text-[11px] font-semibold text-[#BBAA51] uppercase tracking-wider">Development</span>
                <h3 className="text-base font-semibold text-[#1e2125] mt-1 mb-2 group-hover:text-[#BBAA51] transition-colors">
                  {p.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[11px] font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BBAA51] hover:underline"
                >
                  View Live <FaExternalLinkAlt size={10} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;


