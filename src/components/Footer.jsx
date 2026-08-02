import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const socials = [
  { icon: FaGithub,    href: "https://github.com/AshimPoudelnpl",                  label: "GitHub" },
  { icon: FaLinkedin,  href: "https://www.linkedin.com/in/ashim-pdl-5576142a8/",   label: "LinkedIn" },
  { icon: FaInstagram, href: "https://www.instagram.com/ashim_pdl1/",              label: "Instagram" },
  { icon: FaFacebook,  href: "https://www.facebook.com/ashim.poudel.92/",          label: "Facebook" },
];

const navLinks = [
  { label: "Home",     href: "#home" },
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact",  href: "#contact" },
];

const Footer = () => (
  <footer className="bg-[#080808] border-t border-white/5 text-white">
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
      <div className="flex flex-col md:flex-row justify-between gap-8 mb-8">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-lg border border-green-500/30 bg-green-500/5 flex items-center justify-center text-xs font-bold text-green-400">
              AP
            </div>
            <span className="font-bold text-white">Ashim Poudel</span>
          </div>
          <p className="text-gray-600 text-sm max-w-xs leading-relaxed">
            Full-Stack Developer building clean, fast web experiences from Nepalgunj, Nepal.
          </p>
        </div>

        {/* Nav */}
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Quick Links</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="text-gray-500 hover:text-green-400 text-sm transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Socials */}
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Follow Me</p>
          <div className="flex gap-2">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-[#111] border border-gray-800 hover:border-green-500/30 flex items-center justify-center text-gray-500 hover:text-green-400 transition-all duration-200"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-600">
        <p>© {new Date().getFullYear()} Ashim Poudel. All rights reserved.</p>
        <p>Designed & Built by <span className="text-green-400">Ashim Poudel</span></p>
      </div>
    </div>
  </footer>
);

export default Footer;
