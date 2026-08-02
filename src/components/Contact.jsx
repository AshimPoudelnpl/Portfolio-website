import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const info = [
  { icon: FaEnvelope, label: "Email", value: "ashimpdl7@gmail.com", href: "mailto:ashimpdl7@gmail.com" },
  { icon: FaPhone,    label: "Phone", value: "+977 9866938081",      href: "tel:+9779866938081" },
  { icon: FaMapMarkerAlt, label: "Location", value: "Nepalgunj, Nepal", href: null },
];

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="bg-[#0a0a0a] text-white py-24 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-green-400 text-xs font-semibold tracking-widest uppercase mb-2">Get in touch</p>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Me</span>
          </h2>
          <div className="mt-3 w-10 h-[3px] rounded-full bg-gradient-to-r from-green-400 to-blue-500" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="md:w-80 shrink-0"
          >
            <h3 className="text-xl font-bold mb-2">Let's work together</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              I'm open to new projects, freelance work, or full-time opportunities. Feel free to reach out!
            </p>

            <div className="space-y-4">
              {info.map(({ icon: Icon, label, value, href }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-[#111] border border-gray-800 hover:border-green-500/25 transition-colors"
                >
                  <div className="w-9 h-9 rounded-lg bg-green-500/8 border border-green-500/15 flex items-center justify-center shrink-0">
                    <Icon className="text-green-400 text-sm" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-gray-300 hover:text-green-400 text-sm font-medium transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-gray-300 text-sm font-medium">{value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="flex-1"
          >
            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Your Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-[#111] border border-gray-800 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 text-white placeholder-gray-600 rounded-lg px-4 py-3 text-sm outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-[#111] border border-gray-800 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 text-white placeholder-gray-600 rounded-lg px-4 py-3 text-sm outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Subject</label>
                <input
                  type="text"
                  placeholder="Project inquiry..."
                  className="w-full bg-[#111] border border-gray-800 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 text-white placeholder-gray-600 rounded-lg px-4 py-3 text-sm outline-none transition-all"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-1.5 block">Message</label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full bg-[#111] border border-gray-800 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 text-white placeholder-gray-600 rounded-lg px-4 py-3 text-sm outline-none transition-all resize-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 8px 25px rgba(74,222,128,0.2)" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold py-3.5 rounded-lg text-sm shadow-lg shadow-green-500/15"
              >
                Send Message →
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
