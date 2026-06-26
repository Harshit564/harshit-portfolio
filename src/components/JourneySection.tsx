"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Compass, Smartphone, Eye, Sparkles, Database, Cloud, Star, GraduationCap } from "lucide-react";

export default function JourneySection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Flutter",
      subtitle: "UI & Cross-Platform",
      desc: "Cross-platform mobile apps, reactive state management, custom rendering nodes, and bridging channels to native Android/iOS.",
      icon: Compass,
      color: "text-sky-400 border-sky-400/20 bg-sky-950/10",
    },
    {
      title: "Android Native",
      subtitle: "Kotlin, Java, NDK",
      desc: "Native development, Jetpack Compose, view hierarchies, Android SDK internals, and low-level C++ rendering.",
      icon: Smartphone,
      color: "text-green-400 border-green-400/20 bg-green-950/10",
    },
    {
      title: "Accessibility",
      subtitle: "UI Automation",
      desc: "Designing accessibility service utilities, screen reader structures, automated gesture overlays, and custom testing.",
      icon: Eye,
      color: "text-yellow-400 border-yellow-400/20 bg-yellow-950/10",
    },
    {
      title: "Performance",
      subtitle: "Optimization at Scale",
      desc: "Profiling startup lag (SysTrace/Perfetto), memory leaks (LeakCanary), and tuning coroutine multi-threading loops.",
      icon: Sparkles,
      color: "text-primary border-primary/20 bg-primary/5",
    },
    {
      title: "Mobile AI",
      subtitle: "On-Device Inference",
      desc: "Embedding TFLite libraries, training local language model intents, offline audio processing, and hardware GPU delegation.",
      icon: Database,
      color: "text-purple-400 border-purple-400/20 bg-purple-950/10",
    },
    {
      title: "System Design",
      subtitle: "Core Architecture",
      desc: "Distributed client-server models, offline cache sync models, clean architecture (SOLID), and robust concurrent data pipelines.",
      icon: Database,
      color: "text-red-400 border-red-400/20 bg-red-950/10",
    },
    {
      title: "Cloud & DevOps",
      subtitle: "Telemetry & Deploy",
      desc: "Structuring AWS pipelines, Firebase authentication nodes, Docker containers, and automation runner logs.",
      icon: Cloud,
      color: "text-teal-400 border-teal-400/20 bg-teal-950/10",
    },
    {
      title: "Google",
      subtitle: "Next Major Goal",
      desc: "Aspiring to scale mobile platforms, system SDKs, or ML infrastructures within Google's core engineering teams.",
      icon: Star,
      color: "text-amber-400 border-amber-400/25 bg-amber-950/15 shadow-[0_0_20px_rgba(251,191,36,0.15)]",
    },
  ];

  return (
    <section id="journey" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Roadmap</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Technical Journey</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            Interactive map tracing my technical development from cross-platform products to deep system architectures.
          </p>
        </div>

        {/* Desktop interactive roadmap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Steps selector */}
          <div className="lg:col-span-5 space-y-2 max-h-[480px] overflow-y-auto pr-2">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeStep;

              return (
                <button
                  key={step.title}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border text-left transition duration-200 ${
                    isActive
                      ? "border-primary bg-primary/5 text-white"
                      : "border-glass-border bg-transparent text-zinc-400 hover:text-white hover:border-glass-border/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-lg border flex items-center justify-center ${step.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-mono">{step.title}</h4>
                      <p className="text-[10px] text-zinc-500 font-mono">{step.subtitle}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-zinc-600">0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          {/* Step detail viewer */}
          <div className="lg:col-span-7 rounded-2xl border border-glass-border bg-[#030303]/90 p-8 min-h-[280px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 h-40 w-40 bg-[radial-gradient(circle_at_top_right,rgba(79,124,255,0.03),transparent_70%)] pointer-events-none" />

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-mono tracking-widest text-primary border border-primary/20 px-3 py-1 rounded-full bg-primary/5">
                  Milestone Details
                </span>
                <span className="text-xs font-mono text-zinc-500">Step 0{activeStep + 1} / 0{steps.length}</span>
              </div>

              <div className="space-y-2">
                <h4 className="text-3xl font-bold tracking-tight text-white">{steps[activeStep].title}</h4>
                <p className="text-zinc-500 font-mono text-xs uppercase tracking-wider">{steps[activeStep].subtitle}</p>
              </div>

              <p className="text-zinc-300 font-mono text-sm leading-relaxed max-w-xl">
                {steps[activeStep].desc}
              </p>
            </div>

            <div className="border-t border-glass-border pt-6 mt-8 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" />
                <span>Competency Acquired</span>
              </span>
              <span className="text-white font-semibold">Active Mode</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
