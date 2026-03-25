'use client';
import React from 'react';
import { SiFacebook, SiGithub } from "react-icons/si";
import { BsLinkedin } from "react-icons/bs";


const Links = () => {
  return (
    <div className="flex gap-6 my-10 text-xl">
      <a
        href="https://facebook.com/newa.ajut"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-[#1877F2] hover:scale-110 transition"
      >
        <SiFacebook />
      </a>

      <a
        href="https://github.com/Ajut10"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-white hover:scale-110 transition"
      >
        <SiGithub />
      </a>

      <a
        href="https://linkedin.com/in/ajut-dangol-24626b2a1"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-[#0A66C2] hover:scale-110 transition"
      >
        <BsLinkedin />
      </a>

    
      
    </div>
  );
};

export default Links;