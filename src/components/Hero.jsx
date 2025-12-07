import React from "react";
import HeroImage from "../assets/ashim.jpg";
import cv from "../assets/cv.pdf";

const Hero = () => {
  return (
    <div className="bg-black text-white text-center py-16">
      <img
        src={HeroImage}
        alt=""
        className="mx-auto mb-8 w-48 rounded-full object-cover transform transition-transform duration-300 hover:scale-105"
      />
      <h1 className="text-4xl font-bold">
        I'm{" "}
        <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-blue-500">
          Ashim Poudel
        </span>
        ,Full-Stack Developer
      </h1>
      <p className="mt-4 text-lg text-gray-300">
        I am a passionate Full-Stack Developer with expertise in creating
        dynamic and responsive web applications. Skilled in both front-end and
        back-end technologies.
      </p>

      <div className="mt-8 space-x-4">
        <a href="#contact" className="bg-linear-to-r from-green-400 to-blue-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full">
          Contact With Me
        </a>

        {/* FIXED RESUME BUTTON */}
        <a
          href={cv}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-linear-to-r from-pink-500 to-yellow-500 text-white hidden md:inline transform transition-transform duration-300 hover:scale-105 px-4 py-2 rounded-full"
        >
          Resume
        </a>
      </div>
    </div>
  );
};

export default Hero;
