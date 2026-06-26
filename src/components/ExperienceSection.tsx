"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, CheckCircle, ChevronDown, ChevronUp, Cpu, Server, Smartphone, Eye } from "lucide-react";

export default function ExperienceSection() {
  const [expanded, setExpanded] = useState(false);

  const tags = ["Bixby AI", "WearOS", "Kotlin", "Performance", "Accessibility", "Graphics", "Voice AI"];

  const highlights = [
    "Spearheaded concurrency model redesign using Kotlin Coroutines, yielding a 60% performance boost in asynchronous service startup.",
    "Engineered custom Android Accessibility service integrations, allowing voice commands to automate touch interactions dynamically.",
    "Optimized WearOS power-efficiency loops and watch face canvas draw cycles, lowering device battery consumption by 15%.",
    "Developed memory-efficient graphics processing workflows using OpenCL for parallel computations on embedded mobile GPUs.",
    "Collaborated on on-device machine learning integration for natural language understanding and offline Bixby processing."
  ];

  return (
    <section id="experience" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Experience</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Where I've Worked</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            Deep dive into my engineering contributions and achievements at Samsung.
          </p>
        </div>

        {/* Apple Style Card */}
        <motion.div
          layout
          onClick={() => setExpanded(!expanded)}
          className="w-full rounded-2xl border border-glass-border bg-[#030303]/90 hover:border-primary/40 transition-colors duration-300 p-6 md:p-8 cursor-pointer select-none relative group overflow-hidden shadow-2xl"
        >
          {/* Top glow */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* Samsung Styled Logo */}
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center border border-blue-500/20 font-bold text-white tracking-tighter">
                SEC
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white group-hover:text-primary transition duration-300">
                  Senior Software Engineer
                </h4>
                <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono">
                  <span>Samsung R&D Institute</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-500">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary" />
                <span>March 2024 - Present</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-600" />
                <span>Bangalore, India</span>
              </div>
            </div>
          </div>

          {/* Tags list */}
          <div className="flex flex-wrap gap-2 mt-6">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-mono text-zinc-400 bg-zinc-900 border border-glass-border px-2.5 py-1 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8 flex justify-between items-center text-xs font-mono text-zinc-500 border-t border-glass-border pt-4">
            <span className="flex items-center gap-1 group-hover:text-white transition duration-300">
              <Eye className="h-3.5 w-3.5 text-primary" />
              <span>{expanded ? "Click to collapse" : "Click to view architecture & metrics"}</span>
            </span>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </div>

          {/* Expanded Content */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mt-6"
                onClick={(e) => e.stopPropagation()} // Prevent collapse when clicking inner items
              >
                <div className="border-t border-glass-border pt-6 mt-2 space-y-8">
                  {/* Performance Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-xl border border-glass-border bg-black p-4 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Latency Reduction</span>
                      <span className="text-3xl font-bold text-primary font-mono mt-2">-60%</span>
                      <span className="text-xs text-zinc-400 font-mono mt-1">Startup execution speedup</span>
                    </div>
                    <div className="rounded-xl border border-glass-border bg-black p-4 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Power Efficiency</span>
                      <span className="text-3xl font-bold text-white font-mono mt-2">+15%</span>
                      <span className="text-xs text-zinc-400 font-mono mt-1">WearOS idle state saving</span>
                    </div>
                    <div className="rounded-xl border border-glass-border bg-black p-4 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase">Accessibility Speed</span>
                      <span className="text-3xl font-bold text-primary font-mono mt-2">75%</span>
                      <span className="text-xs text-zinc-400 font-mono mt-1">Faster accessibility triggers</span>
                    </div>
                  </div>

                  {/* Architecture Diagram */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-mono uppercase text-zinc-400 tracking-wider">Voice AI Engine Integration Architecture</h5>
                    <div className="p-6 rounded-xl border border-glass-border bg-black/60 font-mono text-xs text-zinc-400 flex flex-col space-y-4">
                      {/* Flowchart Representation */}
                      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex flex-col items-center p-3 rounded border border-glass-border bg-zinc-950 w-full md:w-[22%] text-center">
                          <Smartphone className="h-4 w-4 text-primary mb-1" />
                          <span className="text-white font-semibold">User Speech</span>
                          <span className="text-[10px] text-zinc-500">WearOS / Mobile</span>
                        </div>
                        <div className="hidden md:block text-primary">→</div>
                        <div className="flex flex-col items-center p-3 rounded border border-glass-border bg-zinc-950 w-full md:w-[22%] text-center">
                          <Cpu className="h-4 w-4 text-white mb-1" />
                          <span className="text-white font-semibold">Bixby Service</span>
                          <span className="text-[10px] text-zinc-500">ASR / TTS</span>
                        </div>
                        <div className="hidden md:block text-primary">→</div>
                        <div className="flex flex-col items-center p-3 rounded border border-glass-border bg-zinc-950 w-full md:w-[22%] text-center">
                          <Server className="h-4 w-4 text-primary mb-1" />
                          <span className="text-white font-semibold">Local LLM</span>
                          <span className="text-[10px] text-zinc-500">Intent Parser</span>
                        </div>
                        <div className="hidden md:block text-primary">→</div>
                        <div className="flex flex-col items-center p-3 rounded border border-glass-border bg-zinc-950 w-full md:w-[22%] text-center">
                          <Cpu className="h-4 w-4 text-white mb-1" />
                          <span className="text-white font-semibold">Accessibility</span>
                          <span className="text-[10px] text-zinc-500">Android Node Automation</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-zinc-500 italic mt-2 text-center">
                        Multi-layered offline pipelines leveraging native Kotlin channels, NDK boundaries, and high-performance threading schedulers.
                      </p>
                    </div>
                  </div>

                  {/* Bullet Highlights */}
                  <div className="space-y-4">
                    <h5 className="text-xs font-mono uppercase text-zinc-400 tracking-wider">Key Contributions</h5>
                    <ul className="space-y-3">
                      {highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <p className="text-sm text-zinc-300 font-mono leading-relaxed">{highlight}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
