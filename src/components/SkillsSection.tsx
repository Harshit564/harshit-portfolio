"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function SkillsSection() {
  const skills = [
    { name: "Android", level: "Expert", desc: "AOSP, NDK, Jetpack, Custom Views" },
    { name: "Kotlin", level: "Language", desc: "Coroutines, DSL, Multiplatform" },
    { name: "Java", level: "Language", desc: "Legacy APIs, JNI Integration" },
    { name: "C++", level: "Low Level", desc: "NDK development, Graphics pipelines" },
    { name: "WearOS", level: "Platform", desc: "Watch faces, tiles, ambient power" },
    { name: "AI", level: "On-Device", desc: "LLMs, TensorFlow Lite, ML Kit" },
    { name: "OpenCL", level: "Graphics", desc: "Parallel GPU computing, Shaders" },
    { name: "Coroutines", level: "Concurrency", desc: "Flows, Structured concurrency" },
    { name: "Firebase", level: "Backend", desc: "Firestore, Analytics, Auth, Cloud Messaging" },
    { name: "AWS", level: "Cloud", desc: "S3, EC2, CloudFront, Serverless" },
    { name: "Docker", level: "DevOps", desc: "Containerization, CI/CD runners" },
    { name: "Flutter", level: "Cross-Platform", desc: "Dart, Custom Platform Channels" },
    { name: "System Design", level: "Architecture", desc: "Design Patterns, High availability" },
    { name: "Accessibility", level: "API & Dev", desc: "Screen readers, custom touch targets" },
    { name: "Performance Engineering", level: "Optimization", desc: "Memory leaks, SysTrace, CPU Profiling" },
  ];

  return (
    <section id="skills" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Skills</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Core Technologies</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            Interactive floating cards representing my technical landscape and specializations.
          </p>
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, index }: { skill: { name: string; level: string; desc: string }; index: number }) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Max rotation 15 degrees
    setRotateX(-y / (box.height / 30));
    setRotateY(x / (box.width / 30));
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Staggered floating effect heights
  const floatY = [0, -6 - (index % 4) * 2, 0];

  return (
    <motion.div
      animate={{ y: floatY }}
      transition={{
        repeat: Infinity,
        duration: 4 + (index % 3) * 0.8,
        ease: "easeInOut",
      }}
      className="perspective-1000"
    >
      <motion.div
        style={{
          transformStyle: "preserve-3d",
          rotateX,
          rotateY,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-full h-full p-6 rounded-xl border border-glass-border bg-[#030303]/90 hover:border-primary/50 hover:bg-glass transition duration-300 shadow-lg cursor-default select-none relative group overflow-hidden"
      >
        {/* Subtle hover gradient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(79,124,255,0.06),transparent_50%)] opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />

        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <span className="text-[9px] uppercase font-mono tracking-widest text-primary border border-primary/20 px-2 py-0.5 rounded-full bg-primary/5">
              {skill.level}
            </span>
          </div>
          <h4 className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition duration-300">
            {skill.name}
          </h4>
          <p className="text-zinc-500 font-mono text-xs leading-relaxed min-h-[36px]">
            {skill.desc}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
