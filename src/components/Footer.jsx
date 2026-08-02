import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const socials = [
  { icon: FaGithub, href: "https://github.com/AshimPoudelnpl" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/ashim-pdl-5576142a8/" },
  { icon: FaInstagram, href: "https://www.instagram.com/ashim_pdl1/" },
  { icon: FaFacebook, href: "https://www.facebook.com/ashim.poudel.92/" },
];

const Footer = () => (
  <footer className="bg-gray-950 border-t border-gray-800 text-white py-8">
    <div className="max-w-6xl mx-auto px-6 md:px-12">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">

        <div>
          <p className="font-bold text-lg text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
            Ashim Poudel
          </p>
          <p className="text-gray-500 text-sm mt-0.5">Full-Stack Developer · Nepal</p>
        </div>

        <div className="flex gap-3">
          {socials.map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-gray-900 border border-gray-800 hover:border-green-400/40 flex items-center justify-center text-gray-500 hover:text-green-400 transition-all"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-800 mt-6 pt-5 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} Ashim Poudel. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
