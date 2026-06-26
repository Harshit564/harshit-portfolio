"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import GalaxyWatch3D from "./GalaxyWatch3D";
import { ChevronRight, ArrowDown } from "lucide-react";

export default function HeroSection() {
  const [typedText, setTypedText] = useState("");
  const fullText = "Building AI-powered Mobile Experiences.";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText((prev) => prev + fullText.charAt(index));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { value: "4+", label: "Years Experience" },
    { value: "60%", label: "Performance Improvement" },
    { value: "75%", label: "Reduced User Effort" },
    { value: "Millions", label: "Samsung Users" },
    { value: "2", label: "Samsung Awards" },
  ];

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center bg-black pt-20 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,124,255,0.03),transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-12 md:py-20">
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-xs font-mono text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Senior Roles</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-mono text-zinc-500">Hi,</h2>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight">
                I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-primary">Harshit Singh</span>.
              </h1>
              <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-300">
                Senior Software Engineer
              </h2>
              <div className="min-h-[40px] flex items-center">
                <p className="text-lg sm:text-xl font-mono text-primary typing-cursor">
                  {typedText}
                </p>
              </div>
              <p className="text-zinc-500 font-mono text-sm max-w-lg mt-2">
                Android Expert & Performance Engineer specializing in low-latency systems, AI platform integrations, and WearOS.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/recruiter"
                className="flex items-center gap-2 bg-white text-black hover:bg-zinc-200 font-mono text-xs px-6 py-3 rounded-lg font-semibold tracking-wider uppercase transition duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:scale-102"
              >
                <span>View Resume</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
              <a
                href="#projects"
                className="flex items-center gap-2 border border-glass-border hover:border-primary text-white font-mono text-xs px-6 py-3 rounded-lg font-semibold tracking-wider uppercase transition duration-300 bg-glass hover:bg-glass-hover"
              >
                <span>See Projects</span>
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 border border-primary/40 hover:border-primary text-primary font-mono text-xs px-6 py-3 rounded-lg font-semibold tracking-wider uppercase transition duration-300 bg-primary/5 hover:bg-primary/10"
              >
                <span>Let's Connect</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Side: 3D Galaxy Watch Canvas */}
        <div className="lg:col-span-5 w-full h-[350px] sm:h-[450px] lg:h-[550px] flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-full h-full relative"
          >
            {/* Holographic grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
            <GalaxyWatch3D />
          </motion.div>
        </div>
      </div>

      {/* Animated Stats Section (Apple-style grid) */}
      <div className="w-full border-t border-glass-border bg-zinc-950/50 backdrop-blur-sm py-12 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex flex-col space-y-1 group"
              >
                <span className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-mono group-hover:text-primary transition duration-300">
                  {stat.value}
                </span>
                <span className="text-xs uppercase font-mono text-zinc-500 tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center gap-1 opacity-40 animate-bounce">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Scroll</span>
        <ArrowDown className="h-3.5 w-3.5 text-zinc-500" />
      </div>
    </section>
  );
}
