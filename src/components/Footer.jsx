import React from "react";
import { FaFacebook, FaGit, FaInstagram, FaLinkedin, FaMedium } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-6">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    <div>
                        <h3 className="text-lg font-bold mb-2">Ashim</h3>
                        <p className="text-gray-400 text-xs">
                            Full-Stack Developer based in Nepal.
                        </p>
                    </div>
                    <form className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter Email"
                            className="flex-1 px-3 py-1 rounded text-xs bg-gray-800 text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                        <button className="px-3 py-1 text-xs bg-blue-600 hover:bg-blue-700 rounded font-semibold transition">
                            Subscribe
                        </button>
                    </form>
                    <div className="flex justify-center md:justify-end gap-4 text-lg">
                        <a href="https://www.facebook.com/ashim.poudel.92/" className="text-gray-400 hover:text-white transition"><FaFacebook /></a>
                        <a href="https://www.linkedin.com/in/ashim-pdl-5576142a8/" className="text-gray-400 hover:text-white transition"><FaLinkedin /></a>
                        <a href="https://www.instagram.com/ashim_pdl1/" className="text-gray-400 hover:text-white transition"><FaInstagram /></a>
                        <a href="https://github.com/AshimPoudelnpl" className="text-gray-400 hover:text-white transition"><FaGit /></a>
                    </div>
                </div>
                <div className="border-t border-gray-800 mt-4 pt-4 text-center text-xs text-gray-400">
                    <p className="mb-2">&copy; {new Date().getFullYear()}. All rights reserved.</p>
                    <div className="flex justify-center gap-4">
                        <a href="" className="hover:text-white transition">Privacy</a>
                        <a href="" className="hover:text-white transition">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
