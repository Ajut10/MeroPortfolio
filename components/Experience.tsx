import React from 'react'

const Experience = () => {
  return (
    <div className='flex py-20'>
        <div className='w-1/2 flex flex-col gap-4 h-full p-4  '>
            <h1 className='text-2xl font-semibold text-white'    style={{
        fontFamily: "var(--font-orbitron)",
      }}>Education</h1>
            <div className='bg-white/10 p-4 rounded-lg hover:scale-105 transition duration-300'>
                <p className='text-lg font-medium text-cyan-400'>
                    Bachelor of Computer Application
                </p>
                <p>
                    Kathmandu BernHardt College
                </p>
                <p>
                    2021 - present
                </p>
            </div>
        </div>
        <div className='w-1/2 flex flex-col gap-4 h-full p-4 '>
        <h4 className='text-2xl font-semibold text-white' style={{ fontFamily:'var(--font-orbitron)'}}>
            Experience
        </h4>
        <div className='bg-white/10 p-4 rounded-lg hover:scale-105 transition duration-300'>
            <p className='text-lg font-medium text-cyan-400'>
                Full Stack Developer
            </p>
            <p>
Beyond Tech Nepal </p>
            <p>
                Nov 2025 - present
            </p>
            <p>
                • Developed and maintained web applications using Next.js and React for frontend and Laravel for 
backend services.</p><p>
• Designed and integrated RESTful APIs to handle dynamic content and database operations.</p><p>
• Improved application performance by optimizing components and reducing load time.</p><p>
• Collaborated in development environment, participated in code reviews, and followed clean coding 
standards
            </p>
        </div>
        </div>
    </div>
  )
}

export default Experience