export default function AboutMe() {
  return (
    <main className="relative min-h-screen bg-black text-white px-6 sm:px-10 py-20 overflow-hidden">
      {/* Subtle Grid Background */}
      <div
        className="absolute inset-0 
        bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),
        linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]
        bg-[size:40px_40px] pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Heading */}
        <h1 className="text-4xl sm:text-5xl font-bold mb-6">About Me</h1>

        {/* Intro */}
        <p className="text-white/70 text-lg leading-relaxed mb-10">
          Hi, I’m a full-stack developer passionate about building scalable web
          applications and modern digital experiences. I enjoy working with
          clean UI, structured backend systems, and performance-optimized
          architecture.
        </p>

        {/* Experience / Vision */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">My Vision</h2>
          <p className="text-white/70 leading-relaxed">
            I focus on building systems that are not only functional but
            scalable and maintainable. My goal is to create impactful digital
            products — from ride-sharing platforms to learning management
            systems — that solve real-world problems.
          </p>
        </div>

        {/* Call to Action */}
        <div className="mt-16">
          <a
            href="/ajut_Resume.pdf"
            download
            className="inline-block px-6 py-3 bg-white text-black font-medium rounded-lg hover:scale-105 transition"
          >
            Download CV
          </a>
        </div>
      </div>
    </main>
  );
}
