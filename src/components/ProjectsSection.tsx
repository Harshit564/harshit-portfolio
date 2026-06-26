"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Cpu, Activity, Sprout } from "lucide-react";

export default function ProjectsSection() {
  const projects = [
    {
      id: "ai-keyboard",
      title: "AI Keyboard",
      tagline: "Modern AI typing assistant with accessibility integrations.",
      icon: Cpu,
      tags: ["Kotlin", "LLM", "Accessibility", "Voice API"],
      color: "from-blue-600 to-cyan-500",
    },
    {
      id: "healthcare",
      title: "Healthcare Platform",
      tagline: "Cross-platform appointment booking & COVID telemetry tracker.",
      icon: Activity,
      tags: ["Flutter", "Firebase", "Python", "Appointments"],
      color: "from-red-500 to-orange-500",
    },
    {
      id: "crop-prediction",
      title: "Crop Prediction IoT",
      tagline: "Precision farming & IoT ML crop recommendation model.",
      icon: Sprout,
      tags: ["ML", "Flutter", "Django", "IoT Devices"],
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section id="projects" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Portfolio</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Stellar Projects</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            Explore detailed architecture breakdowns and performance metrics for each build.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group"
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="flex flex-col h-full rounded-2xl border border-glass-border bg-[#030303]/90 hover:border-primary/50 hover:bg-glass p-6 transition duration-300 relative overflow-hidden shadow-xl"
                >
                  {/* Styled glow border */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,124,255,0.03),transparent_60%)] pointer-events-none" />

                  <div className="flex justify-between items-start mb-8">
                    {/* Stylized Icon container */}
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center border border-white/5`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    {/* Link indicator */}
                    <div className="p-2 rounded-full border border-glass-border group-hover:border-primary group-hover:bg-primary/5 text-zinc-500 group-hover:text-white transition duration-300">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex-grow space-y-3">
                    <h4 className="text-2xl font-bold tracking-tight text-white group-hover:text-primary transition duration-300">
                      {project.title}
                    </h4>
                    <p className="text-zinc-500 font-mono text-xs leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Badges list */}
                  <div className="flex flex-wrap gap-1.5 mt-8 border-t border-glass-border pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-mono text-zinc-400 bg-zinc-900 border border-glass-border px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
