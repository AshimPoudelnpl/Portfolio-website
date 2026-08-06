import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import ppImage from "../assets/pp.jpg";

const socials = [
  { icon: FaGithub, href: "https://github.com/AshimPoudelnpl", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://www.linkedin.com/in/ashim-pdl-5576142a8/", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://www.instagram.com/ashim_pdl1/", label: "Instagram" },
  { icon: FaFacebookF, href: "https://www.facebook.com/ashim.poudel.92/", label: "Facebook" },
];

const navLinks = [
  { label: "Home",      href: "#home" },
  { label: "About",     href: "#features" },
  { label: "Services",  href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact",   href: "#contact" },
];

const Footer = () => (
  <footer className="bg-[#ecf0f3] border-t border-gray-200 py-12">
    <div className="max-w-7xl mx-auto px-6 md:px-10">

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-gray-200">

        {/* Brand */}
        <div className="flex items-center gap-4">
          <img src={ppImage} alt="Ashim Poudel" className="w-14 h-14 rounded-xl object-cover" />
          <div>
            <h3 className="text-base font-bold text-[#1e2125]">Ashim Poudel</h3>
            <p className="text-gray-500 text-xs mt-1 leading-relaxed max-w-xs">
              Full-Stack Developer crafting responsive, performant web applications.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-xs font-semibold text-[#BBAA51] tracking-[2px] uppercase mb-4">Quick Links</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map(({ label, href }) => (
              <a key={label} href={href} className="text-gray-500 hover:text-[#BBAA51] text-sm transition-colors">
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Socials */}
        <div className="md:text-right">
          <p className="text-xs font-semibold text-[#BBAA51] tracking-[2px] uppercase mb-4">Find Me</p>
          <div className="flex gap-3 md:justify-end">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:text-[#BBAA51] hover:border-[#BBAA51] transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

      </div>

      <p className="pt-8 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Ashim Poudel. All rights reserved.
      </p>

    </div>
  </footer>
);

export default Footer;


