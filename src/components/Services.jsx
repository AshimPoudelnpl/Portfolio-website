import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaCode, FaPaintBrush, FaServer, FaLayerGroup, FaDatabase, FaCloud } from "react-icons/fa";

const services = [
  { icon: FaCode,        title: "Web Development",      desc: "Responsive, dynamic websites built with React, Node.js, and modern tooling." },
  { icon: FaPaintBrush,  title: "Frontend Development", desc: "Clean, accessible UIs with smooth interactions and great user experience." },
  { icon: FaServer,      title: "Backend Development",  desc: "Robust REST APIs and server-side logic with Node.js, Express, and FastAPI." },
  { icon: FaLayerGroup,  title: "Full-Stack Solutions",  desc: "End-to-end web solutions — from database design to production deployment." },
  { icon: FaDatabase,    title: "State Management",     desc: "Scalable state architecture using Redux, Context API, and Zustand." },
  { icon: FaCloud,       title: "Cloud & DevOps",       desc: "CI/CD pipelines and cloud deployments for scalable, reliable applications." },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="bg-[#0a0a0a] text-white py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-green-400 text-xs font-semibold tracking-widest uppercase mb-2">What I do</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Services</span>
          </h2>
          <div className="mt-3 w-10 h-[3px] rounded-full bg-gradient-to-r from-green-400 to-blue-500" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="group bg-[#111] border border-gray-800 hover:border-green-500/30 rounded-xl p-6 transition-all duration-250"
              >
                <div className="w-10 h-10 rounded-lg bg-green-500/8 border border-green-500/15 flex items-center justify-center mb-5 group-hover:bg-green-500/12 transition-colors">
                  <Icon className="text-green-400 text-base" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
