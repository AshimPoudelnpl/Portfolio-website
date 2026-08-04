import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiPhoneCall, FiMapPin, FiArrowRight } from "react-icons/fi";

const info = [
  { icon: FiMail, label: "EMAIL", value: "ashimpdl7@gmail.com", href: "mailto:ashimpdl7@gmail.com" },
  { icon: FiPhoneCall, label: "PHONE", value: "+977 9866938081", href: "tel:+9779866938081" },
  { icon: FiMapPin, label: "LOCATION", value: "Nepalgunj, Nepal", href: null },
];

const inputClass = "w-full bg-white border border-gray-200 text-[#1e2125] rounded-lg px-4 py-3 text-sm outline-none focus:border-[#0ea5e9] transition-colors";

const Contact = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" ref={ref} className="bg-[#ecf0f3] py-24 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-[#0ea5e9] text-xs font-semibold tracking-[2px] uppercase mb-2">Contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1e2125]">Get In Touch</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
          >
            <h3 className="text-xl font-bold text-[#1e2125] mb-2">Let's work together</h3>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">
              Available for freelance work and full-time positions. Reach out via phone or email.
            </p>
            <div className="space-y-5">
              {info.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#0ea5e9]/10 flex items-center justify-center text-[#0ea5e9]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-[#1e2125] hover:text-[#0ea5e9] text-sm font-medium transition-colors">{value}</a>
                    ) : (
                      <p className="text-[#1e2125] text-sm font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-7 bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
          >
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Your Name</label>
                  <input type="text" placeholder="John Doe" className={inputClass} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Phone Number</label>
                  <input type="text" placeholder="+1 234 567 890" className={inputClass} />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Email Address</label>
                <input type="email" placeholder="john@example.com" className={inputClass} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Subject</label>
                <input type="text" placeholder="Project Inquiry" className={inputClass} />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">Message</label>
                <textarea rows="5" placeholder="Tell me about your project..." className={`${inputClass} resize-none`} />
              </div>
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#0ea5e9] text-white font-semibold py-3 rounded-lg text-sm hover:bg-[#0284c7] transition-colors flex items-center justify-center gap-2"
              >
                Send Message <FiArrowRight size={16} />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
