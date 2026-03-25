'use client';

import React, { Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function Avatar() {
  const { scene } = useGLTF('/Robot.glb'); // ← Change this path
  const avatarRef = React.useRef<THREE.Group>(null);

  useFrame((state) => {
    if (avatarRef.current) {
      avatarRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <primitive
      ref={avatarRef}
      object={scene}
      scale={1}
      position={[0, -1.8, 0]}
    />
  );
}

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

      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Text Content */}
          <div className="space-y-8">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={{fontFamily: 'var(--font-orbitron)'}}>
              About Me
            </h1>

            <p className="text-white/70 text-lg leading-relaxed">
              Hi, I’m a full-stack developer passionate about building scalable 
              web applications and modern digital experiences. I enjoy working 
              with clean UI, structured backend systems, and performance-optimized 
              architecture.
            </p>

            <div>
              <h2 className="text-2xl font-semibold mb-4 text-cyan-400">My Vision</h2>
              <p className="text-white/70 leading-relaxed">
                I focus on building systems that are not only functional but 
                scalable and maintainable. I’m passionate about clean code, and intuitive user interfaces. I’m always eager to learn new technologies and improve my skills to create impactful digital solutions.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="/ajut_Resume.pdf"
                download
                className="inline-block px-8 py-3.5 bg-white text-black font-medium rounded-xl hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Side - 3D Human Avatar */}
          <div className="relative h-[520px] md:h-[620px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-950/50 backdrop-blur-xl">
            <Canvas camera={{ position: [0, 1, 7], fov: 42 }}>
              <Suspense fallback={null}>
                <ambientLight intensity={0.7} />
                <directionalLight position={[5, 10, 8]} intensity={1.8} />
                <pointLight position={[-5, 5, -5]} color="#a855f7" intensity={0.6} />

                <Float speed={1.8} rotationIntensity={0.6} floatIntensity={0.5}>
                  <Avatar />
                </Float>

                <Environment preset="night" />
                <OrbitControls 
                  enablePan={false} 
                  enableZoom={false} 
                  enableDamping 
                  dampingFactor={0.1}
                  minPolarAngle={Math.PI * 0.4}
                  maxPolarAngle={Math.PI * 1.6}
                />
              </Suspense>
            </Canvas>

            {/* Subtle glow overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </main>
  );
}