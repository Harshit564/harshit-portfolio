"use client";

import { motion } from "framer-motion";
import { Trophy, Award } from "lucide-react";

export default function AchievementsSection() {
  const achievements = [
    {
      title: "Excellence Award",
      issuer: "Samsung Electronics R&D",
      year: "2025",
      description: "Awarded for exceptional technical contributions to WearOS battery-saving loops and low-latency speech pipelines, improving efficiency by 15%.",
      icon: Trophy,
      color: "from-amber-500 to-yellow-600 border-amber-500/20 text-amber-500",
    },
    {
      title: "Spot Award",
      issuer: "Samsung Electronics R&D",
      year: "2023",
      description: "Recognized for rapidly identifying, debugging, and resolving a critical memory leakage crash within the Bixby Voice assistant system.",
      icon: Award,
      color: "from-blue-500 to-indigo-600 border-blue-500/20 text-blue-500",
    },
  ];

  return (
    <section id="achievements" className="relative w-full py-24 bg-black border-t border-glass-border">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Recognition</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Achievements</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            Honored with performance and excellence commendations at Samsung.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-glass-border bg-[#030303]/90 p-6 md:p-8 flex flex-col justify-between relative overflow-hidden transition-colors hover:border-primary/30 shadow-2xl"
              >
                {/* Background radial glow */}
                <div className="absolute top-0 right-0 h-32 w-32 bg-[radial-gradient(circle_at_top_right,rgba(79,124,255,0.02),transparent_70%)] pointer-events-none" />

                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center border border-white/5`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-mono font-bold text-zinc-500 bg-zinc-900 border border-glass-border px-3 py-1 rounded-md">
                      {item.year}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold tracking-tight text-white">{item.title}</h4>
                    <p className="text-xs font-mono text-primary font-semibold">{item.issuer}</p>
                  </div>

                  <p className="text-zinc-400 font-mono text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
