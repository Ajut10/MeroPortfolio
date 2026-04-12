'use client';
import React, { useState } from 'react';
import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  shortDesc: string;
  fullDesc: string;
  tech: string[];
  image: string;
  btntype?: string;
  link: string;
}

const Project = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = [
    
      {
      id: 1,
      title: 'KitabFlow',
      shortDesc: 'A chatbot application integrated with Groq AI.',
      fullDesc:
        "KitabFlow is an intelligent chatbot application powered by Groq AI, designed for fast and responsive conversational experiences. Built with the MERN stack, it features real-time AI responses, conversation history, and a clean chat interface. The app leverages Groq's high-speed inference to deliver near-instant replies, making interactions feel natural and fluid.",
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Groq AI'],
      image: '/kitabflow.jpg',
      btntype: 'View Project',
      link: 'https://kitabflow.ajut.com.np',
    },
    {

      id: 2,
      title: 'GadiSewa',
      shortDesc: 'A ride-sharing platform built with MERN stack.',
      fullDesc:
        'GadiSewa is a comprehensive ride-sharing platform that connects drivers and passengers in real-time. Built with the MERN stack (MongoDB, Express.js, React, Node.js), it features real-time tracking, secure payment integration, driver verification, and an intuitive user interface. The platform handles thousands of daily rides with features like route optimization and fare estimation',
      tech: [
        'React',
        'Node.js',
        'MongoDB',
        'Express',
        'Socket.io',
        'Google Maps API',
      ],
      image: '/gadisewa.jpg',
      btntype: 'View Github',
      link: 'https://github.com/Ajut10/GadiSewa',
    },
    {
      id: 3,
      title: 'Liquor Ecommerce',
      shortDesc: 'An Liquor ecommerce platform built with MERN stack.',
      fullDesc:
        'A full-featured ecommerce platform with admin dashboard, inventory management, and secure checkout. Includes features like product filter, wishlist, and multi-vendor support. The platform is optimized for performance.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
      image: '/ecommerce.jpg',
      btntype: 'View Github',
      link: 'https://github.com/Ajut10/jadiya',
    },
    
  ];

  return (
    <div className="relative">
      <h1
        className="text-4xl font-semibold text-white"
        style={{ fontFamily: 'var(--font-orbitron)' }}
      >
        Projects
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col gap-4  p-4 bg-white/20 rounded-lg hover:scale-105 transition duration-300 cursor-pointer text-center"
            onClick={() => setSelectedProject(project)}
          >
            <h2 className="text-xl font-semibold text-cyan-400">
              {project.title}
            </h2>
            <p className="text-gray-200 h-16">{project.shortDesc}</p>
            <button
              className={`font-semibold py-2 px-4 rounded transition bg-white hover:scale-105 text-black`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedProject(project);
              }}
            >
              View Project
            </button>
          </div>
        ))}
      </div>

      {/* Modal Overlay */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 sm:p-8"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-gray-600 rounded-2xl max-w-2xl w-full p-8 relative animate-in fade-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl"
            >
              ×
            </button>

            {/* Project Content */}
            <div className="space-y-6">
              <h2
                className="text-3xl font-bold text-white"
                style={{ fontFamily: 'var(--font-orbitron)' }}
              >
                {selectedProject.title}
              </h2>

              <p className="text-gray-300 leading-relaxed">
                {selectedProject.fullDesc}
              </p>

              {/* Tech Stack */}
              <div>
                <h3 className="text-white font-semibold mb-2">
                  Technologies Used:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.image && (
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  width={200}
                  height={400}
                  className="rounded-lg"
                />
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white hover:bg-white/60 text-black font-bold py-3 px-6 rounded-lg text-center transition"
                >
                  {selectedProject.btntype || 'View Project'}
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project;
