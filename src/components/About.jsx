import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { 
  FiMenu, 
  FiBookOpen, 
  FiTv, 
  FiSmartphone, 
  FiDatabase, 
  FiLayers 
} from "react-icons/fi";

const services = [
  {
    icon: FiMenu,
    title: "Business Strategy",
    description: "I throw myself down with among the tall grass by the stream as I lie close to the earth.",
  },
  {
    icon: FiBookOpen,
    title: "App Development",
    description: "We'll handle everything from to app development process until it is time to make your project live.",
  },
  {
    icon: FiTv,
    title: "Business Strategy",
    description: "We'll help you optimize your business processes to maximize profitability and eliminate unnecessary costs.",
  },
  {
    icon: FiSmartphone,
    title: "Mobile App",
    description: "Using our expertise in mobile application development to create beautiful pixel-perfect designs.",
  },
  {
    icon: FiDatabase,
    title: "SEO Optimisation",
    description: "Your website ranking matters. Our SEO services will help you get to the top of the ranks and stay there!",
  },
  {
    icon: FiLayers,
    title: "UX Consulting",
    description: "A UX consultant is responsible for many of the same tasks as a UX designer, but they typically.",
  },
];

const skills = [
  { label: "HTML & CSS", pct: 83 },
  { label: "React JS", pct: 75 },
  { label: "Node JS", pct: 67 },
  { label: "MongoDB", pct: 60 },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" ref={ref} className="bg-[#ecf0f3] text-[#1e2125] py-24 border-b border-gray-300/60">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        {/* ── Section Title ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="text-[#BBAA51] text-xs font-bold tracking-[2px] uppercase mb-2">
            ABOUT ME
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1e2125] tracking-tight">
            About Me
          </h2>
        </motion.div>

        {/* ── 3-Column Services Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map(({ icon: Icon, title, description }, index) => (
            <motion.div
              key={title + index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-[#ecf0f3] shadow-[10px_10px_19px_#bebebe,-10px_-10px_19px_#ffffff] hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="mb-6 text-[#BBAA51] text-3xl">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-[#1e2125] mb-4 group-hover:text-[#BBAA51] transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-[#3c3e41] text-sm leading-relaxed mb-6">
                  {description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Skills Progress Bar Section ── */}
        <div className="max-w-3xl mx-auto pt-6">
          <h3 className="text-2xl font-bold mb-8 text-[#1e2125]">Development Skills</h3>
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <div key={skill.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-bold tracking-wider text-[#3c3e41] uppercase">{skill.label}</span>
                  <span className="text-xs font-bold text-[#BBAA51]">{skill.pct}%</span>
                </div>
                <div className="h-3 bg-[#ecf0f3] rounded-full overflow-hidden p-0.5 shadow-[inset_3px_3px_6px_#c5c5c5,inset_-3px_-3px_6px_#ffffff]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.pct}%` } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-gradient-to-r from-[#BBAA51] to-[#A8973E]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;


