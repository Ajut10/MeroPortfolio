'use client';

import React from 'react';
import { MdPhone, MdEmail } from 'react-icons/md';
import { FiMapPin } from 'react-icons/fi';


const Contact = () => {
  const contactInfo = [
    {
      name: 'Lagan Tole, Kathmandu',
      icon: <FiMapPin className="text-2xl text-white" />,
      link: null,
    },
    {
      name: 'ajud10gol@gmail.com',
      icon: <MdEmail className="text-2xl text-white" />,
      link: 'mailto:example@example.com',
    },
    {
      name: '+1234567890',
      icon: <MdPhone className="text-2xl text-white" />,
      link: '',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-8">
      <h1
        className="text-3xl font-semibold text-center mb-20"
        style={{ fontFamily: 'var(--font-orbitron)' }}
      >
        Contact Me
      </h1>

      <div className="flex flex-wrap justify-center gap-6 text-lg text-white/80">
        {contactInfo.map((info, idx) => (
          <div
            key={idx}
            className="flex flex-col w-64 items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:scale-105 transition duration-300"
          >
            <div className="rounded-full p-4 border-2  border-cyan-500">
              {info.icon}
            </div>

            {info.link ? (
              <a
                href={info.link}
                className="text-xl hover:text-cyan-400 transition"
              >
                {info.name}
              </a>
            ) : (
              <p className="text-xl">{info.name}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contact;
