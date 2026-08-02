import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import ProjectImage1 from "../assets/votingimage.jpg";
import ProjectImage2 from "../assets/passop.jpg";
import ProjectImage3 from "../assets/Todolist.jpg";

const projects = [
  {
    id: 1,
    name: "Voting Website",
    desc: "A secure online voting platform with real-time results and an admin dashboard.",
    tech: ["React", "Python", "FastAPI"],
    image: ProjectImage1,
    github: "https://github.com/AshimPoudelnpl/EMAT",
  },
  {
    id: 2,
    name: "Passport Manager",
    desc: "Full-stack credential manager with encrypted storage and user authentication.",
    tech: ["React", "Node.js", "MongoDB"],
    image: ProjectImage2,
    github: "https://github.com/AshimPoudelnpl/Password_manager",
  },
  {
    id: 3,
    name: "iTask — To-Do App",
    desc: "A clean, fast task manager with local persistence and intuitive UI.",
    tech: ["React", "Tailwind CSS"],
    image: ProjectImage3,
    github: "https://github.com/AshimPoudelnpl/Todo_list-iTask",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="bg-[#0d0d0d] text-white py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-green-400 text-xs font-semibold tracking-widest uppercase mb-2">My work</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Projects</span>
          </h2>
          <div className="mt-3 w-10 h-[3px] rounded-full bg-gradient-to-r from-green-400 to-blue-500" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="group bg-[#111] border border-gray-800 hover:border-green-500/30 rounded-xl overflow-hidden transition-all duration-250"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-44">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-white/20 transition"
                  >
                    <FaExternalLinkAlt size={11} /> View Project
                  </a>
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-white mb-1.5">{p.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.desc}</p>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-gray-800/80 border border-gray-700 text-gray-400 px-2.5 py-0.5 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-green-500 to-blue-500 px-4 py-2 rounded-lg hover:opacity-90 transition shadow-md shadow-green-500/15"
                >
                  <FaGithub size={13} /> GitHub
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
