"use client";

import { motion } from "framer-motion";
import { ArrowDown, Calendar, Cpu, Activity, Brain, Watch, Trophy, BookOpen } from "lucide-react";

export default function AboutSection() {
  const milestones = [
    {
      year: "2022",
      title: "Joined Samsung",
      description: "Began journey as a Software Engineer at Samsung R&D, working on core mobile architectures.",
      icon: Calendar,
    },
    {
      year: "2022 - 2023",
      title: "Worked on Medical Imaging",
      description: "Designed ultra-fast graphic processing and image loading pipelines for mobile diagnostics.",
      icon: Activity,
    },
    {
      year: "2023",
      title: "Moved to Bixby Team",
      description: "Engineered high-scale, low-latency Bixby Voice assistant system architectures.",
      icon: Brain,
    },
    {
      year: "2023 - 2024",
      title: "Performance Engineering",
      description: "Optimized startup benchmarks, achieving a 60% latency reduction using custom Coroutine schedulers.",
      icon: Cpu,
    },
    {
      year: "2024",
      title: "Galaxy Watch & WearOS",
      description: "Developed platform features and power-efficient notification engines for Galaxy Watches.",
      icon: Watch,
    },
    {
      year: "2024 - Present",
      title: "AI Experiences",
      description: "Integrated on-device LLMs, voice recognition, and accessibility service pipelines.",
      icon: Trophy,
    },
  ];

  return (
    <section id="about" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Timeline</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">About My Journey</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            A quick walk through my professional evolution and milestones at Samsung.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative mt-12 pl-6 md:pl-0">
          {/* Vertical Track Line */}
          <div className="absolute left-[29px] md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-zinc-800 to-zinc-950 -translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={milestone.title}
                  className="flex flex-col md:flex-row items-start md:items-center relative"
                >
                  {/* Circle Indicator */}
                  <div className="absolute left-[29px] md:left-1/2 top-1 md:top-auto w-6 h-6 rounded-full border-2 border-primary bg-black flex items-center justify-center -translate-x-1/2 z-10 shadow-[0_0_15px_rgba(79,124,255,0.4)]">
                    <Icon className="h-3 w-3 text-primary" />
                  </div>

                  {/* Left Side Content (Desktop) */}
                  <div className={`w-full md:w-1/2 pr-0 md:pr-12 pl-8 md:pl-0 text-left ${isEven ? "md:text-right" : "md:opacity-0 md:pointer-events-none md:absolute"}`}>
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full inline-block">
                        {milestone.year}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-2">{milestone.title}</h4>
                      <p className="text-zinc-400 text-sm font-mono leading-relaxed max-w-sm ml-auto mr-0 md:ml-auto md:mr-0">
                        {milestone.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Side Content (Desktop) */}
                  <div className={`w-full md:w-1/2 pl-8 md:pl-12 text-left ${!isEven ? "md:text-left" : "md:opacity-0 md:pointer-events-none md:absolute"}`}>
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full inline-block">
                        {milestone.year}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-2">{milestone.title}</h4>
                      <p className="text-zinc-400 text-sm font-mono leading-relaxed max-w-sm">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Small transition arrow at the end */}
        <div className="flex justify-center mt-16">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-10 h-10 rounded-full border border-glass-border flex items-center justify-center bg-zinc-950"
          >
            <ArrowDown className="h-4 w-4 text-zinc-500" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
