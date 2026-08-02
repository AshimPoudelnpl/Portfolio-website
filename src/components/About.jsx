import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AboutImage from "../assets/poudel.jpg";

const skills = [
  { label: "HTML & CSS", pct: 83 },
  { label: "React JS", pct: 75 },
  { label: "Node JS", pct: 67 },
  { label: "MongoDB", pct: 60 },
];

const stats = [
  { value: "3+", label: "Years Exp." },
  { value: "10+", label: "Projects" },
  { value: "10+", label: "Clients" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="bg-[#0d0d0d] text-white py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-green-400 text-xs font-semibold tracking-widest uppercase mb-2">Who I am</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Me</span>
          </h2>
          <div className="mt-3 w-10 h-[3px] rounded-full bg-gradient-to-r from-green-400 to-blue-500" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-14 items-start">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="shrink-0 mx-auto md:mx-0"
          >
            <div className="relative">
              <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-green-500/30 to-blue-500/30" />
              <img
                src={AboutImage}
                alt="Ashim Poudel"
                className="relative w-64 h-72 rounded-2xl object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="flex-1"
          >
            <p className="text-gray-400 leading-relaxed mb-8 text-[15px]">
              I'm a Full-Stack Developer who loves building modern, responsive web applications.
              I bridge front-end and back-end to create seamless digital experiences — from
              pixel-perfect UIs to robust APIs. Currently pursuing my degree at{" "}
              <span className="text-gray-200 font-medium">Mahendra Multiple Campus, Nepalgunj</span>.
            </p>

            {/* Skills */}
            <div className="space-y-4 mb-10">
              {skills.map((skill, i) => (
                <div key={skill.label}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-300">{skill.label}</span>
                    <span className="text-sm text-gray-500">{skill.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${skill.pct}%` } : {}}
                      transition={{ delay: 0.4 + i * 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-green-400 to-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.65 + i * 0.1 }}
                  className="bg-[#111] border border-gray-800 hover:border-green-500/30 rounded-xl p-4 text-center transition-colors duration-200"
                >
                  <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
                    {value}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
