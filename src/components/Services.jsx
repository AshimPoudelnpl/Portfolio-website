import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiCode, FiLayout, FiServer, FiLayers, FiDatabase, FiCloud } from "react-icons/fi";

const services = [
  { icon: FiCode,     title: "Web Development",    desc: "Responsive, dynamic websites built with React, Node.js, and modern tooling." },
  { icon: FiLayout,   title: "Frontend Development", desc: "Clean, accessible UIs with smooth interactions and great user experience." },
  { icon: FiServer,   title: "Backend Development",  desc: "Robust REST APIs and server-side logic with Node.js, Express, and FastAPI." },
  { icon: FiLayers,   title: "Full-Stack Solutions",  desc: "End-to-end web solutions — from database design to production deployment." },
  { icon: FiDatabase, title: "State Management",    desc: "Scalable state architecture using Redux, Context API, and Zustand." },
  { icon: FiCloud,    title: "Cloud & DevOps",       desc: "CI/CD pipelines and cloud deployments for scalable, reliable applications." },
];

const Services = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} className="bg-[#ecf0f3] py-24 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[#BBAA51] text-xs font-semibold tracking-[2px] uppercase mb-2">What I Do</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e2125]">My Services</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group bg-white rounded-xl p-6 border border-gray-100 hover:border-[#BBAA51]/30 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-[#BBAA51]/10 flex items-center justify-center text-[#BBAA51] mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="text-base font-semibold text-[#1e2125] mb-2 group-hover:text-[#BBAA51] transition-colors">
                  {s.title}
                </h3>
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


