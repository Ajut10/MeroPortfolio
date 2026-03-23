import React from 'react';
import { SiFacebook, SiGithub, SiLinkerd, SiX } from 'react-icons/si';

const Links = () => {
  return (
    <div className="flex gap-6 my-10 text-xl">
      <a
        href="https://facebook.com"

       
        rel="noopener noreferrer"
        className="text-white/70 hover:text-[#1877F2] hover:scale-110 transition"
      >
        <SiFacebook />
      </a>

      <a
        href="https://github.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-white hover:scale-110 transition"
      >
        <SiGithub />
      </a>

      <a
        href="https://linkedin.com/in/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-[#0A66C2] hover:scale-110 transition"
      >
        <SiLinkerd />
      </a>

      <a
        href="https://twitter.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        className="text-white/70 hover:text-white hover:scale-110 transition"
      >
        <SiX />
      </a>
    </div>
  );
};

export default Links;
