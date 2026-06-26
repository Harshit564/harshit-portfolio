"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Cpu, Shield, Compass, CheckCircle } from "lucide-react";

export default function AIKeyboardCaseStudy() {
  const metrics = [
    { label: "Suggestion Latency", value: "<12ms", desc: "Real-time on-device inference" },
    { label: "Typing Efficiency", value: "+50%", desc: "Reduced keystrokes via LLM" },
    { label: "Memory Footprint", value: "32MB", desc: "Low-overhead background execution" },
    { label: "Voice Processing", value: "Offline", desc: "No internet connectivity needed" },
  ];

  const architecturalSteps = [
    { title: "Audio Capture", desc: "Embedded NDK layer captures microphone buffers with noise cancellation." },
    { title: "On-Device Inference", desc: "TensorFlow Lite parses language structures directly in native memory." },
    { title: "Accessibility Mapper", desc: "Android Accessibility nodes are crawled to discover active UI boundaries." },
    { title: "Macro Dispatcher", desc: "Dispatches touch events to automate workflows based on voice intent." },
  ];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        
        {/* Back Link */}
        <Link href="/#projects" className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition duration-300">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        {/* Hero Section */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-xs font-mono text-blue-400">
            <span>Featured Case Study</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">AI Keyboard</h1>
          <p className="text-zinc-400 text-lg font-mono leading-relaxed">
            A privacy-first, on-device AI typing assistant and hands-free macro automation utility powered by local LLMs and Android Accessibility APIs.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <a
            href="https://github.com"
            target="_blank"
            className="flex items-center gap-2 rounded-lg border border-glass-border bg-glass hover:bg-glass-hover px-5 py-2.5 text-sm font-mono text-zinc-300 hover:text-white transition duration-300"
          >
            <svg className="h-4 w-4 text-primary fill-current" viewBox="0 0 24 24">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
            <span>GitHub Repository</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 rounded-lg border border-primary/40 bg-primary/5 hover:bg-primary/10 px-5 py-2.5 text-sm font-mono text-primary hover:text-primary transition duration-300"
          >
            <ExternalLink className="h-4 w-4" />
            <span>Live Demo</span>
          </a>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-glass-border py-8">
          {metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <span className="text-[10px] uppercase font-mono text-zinc-500">{metric.label}</span>
              <p className="text-2xl font-bold text-white font-mono">{metric.value}</p>
              <p className="text-xs text-zinc-400 font-mono">{metric.desc}</p>
            </div>
          ))}
        </div>

        {/* CSS UI Mockup */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Interface Preview</h2>
          <div className="rounded-2xl border border-glass-border bg-[#030303] p-6 flex flex-col items-center justify-center">
            {/* Keyboard Mobile Mockup */}
            <div className="w-full max-w-sm border border-zinc-800 rounded-3xl bg-[#0a0a0a] overflow-hidden shadow-2xl relative">
              {/* Phone speaker/camera mock */}
              <div className="h-6 w-full flex items-center justify-center bg-black">
                <div className="h-1 w-12 rounded-full bg-zinc-800" />
              </div>
              
              {/* Screen Content */}
              <div className="p-4 h-40 flex flex-col justify-end bg-gradient-to-b from-[#0a0a0a] to-zinc-950 font-mono text-xs text-zinc-500">
                <div className="space-y-2">
                  <div className="bg-zinc-900 border border-glass-border p-2.5 rounded-lg text-white max-w-[80%]">
                    Type "Draft an email saying I am running late"
                  </div>
                  <div className="bg-primary/15 border border-primary/30 p-2.5 rounded-lg text-primary self-end ml-auto max-w-[80%] text-right font-semibold animate-pulse">
                    Drafting response offline...
                  </div>
                </div>
              </div>

              {/* Keyboard interface */}
              <div className="bg-zinc-950 border-t border-zinc-900 p-3 space-y-2">
                {/* Suggestions Bar */}
                <div className="flex gap-2 justify-center py-1">
                  <span className="text-[9px] font-mono text-primary bg-primary/10 border border-primary/30 px-2 py-0.5 rounded-full font-bold">
                    Running late
                  </span>
                  <span className="text-[9px] font-mono text-zinc-400 bg-zinc-900 border border-glass-border px-2 py-0.5 rounded-full">
                    Apologies
                  </span>
                  <span className="text-[9px] font-mono text-zinc-400 bg-zinc-900 border border-glass-border px-2 py-0.5 rounded-full">
                    Traffic delay
                  </span>
                </div>
                {/* Visual keys layout */}
                <div className="grid grid-cols-10 gap-1 text-[10px] text-zinc-400 font-mono text-center">
                  {["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"].map((k) => (
                    <div key={k} className="p-2 rounded bg-zinc-900 border border-zinc-800">{k}</div>
                  ))}
                  {["A", "S", "D", "F", "G", "H", "J", "K", "L", ""].map((k, i) => (
                    k ? <div key={k} className="p-2 rounded bg-zinc-900 border border-zinc-800">{k}</div> : <div key={i} />
                  ))}
                  {["⇧", "Z", "X", "C", "V", "B", "N", "M", "⌫", ""].map((k, i) => (
                    k ? <div key={k} className={`p-2 rounded bg-zinc-900 border border-zinc-800 ${k === "⌫" || k === "⇧" ? "text-primary bg-zinc-900" : ""}`}>{k}</div> : <div key={i} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[10px] text-zinc-500 font-mono mt-3">Interactive HTML interface mockup mapping suggestions.</p>
          </div>
        </div>

        {/* Architecture Breakdown */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold tracking-tight text-white">System Architecture</h3>
          <p className="text-zinc-400 font-mono text-sm leading-relaxed">
            To achieve sub-15ms typing response on mid-range Android hardware, the keyboard runs a dual-layer thread scheduler. The user input loop is isolated from the heavier machine learning execution paths.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {architecturalSteps.map((step, idx) => (
              <div key={step.title} className="p-5 rounded-xl border border-glass-border bg-[#030303] space-y-2">
                <span className="text-xs font-mono text-primary font-bold">0{idx + 1} // {step.title}</span>
                <p className="text-zinc-400 font-mono text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Highlights */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-tight text-white">Implementation Achievements</h3>
          <ul className="space-y-3">
            {[
              "Implemented TensorFlow Lite custom delegate model utilizing Android GPU parallel compute scripts (OpenCL) to run model inferences in under 12ms.",
              "Designed fallback offline vocabularies to scale predictions seamlessly across devices with minimal memory profiles.",
              "Mapped Android Accessibility Node hierarchies to build voice macros, allowing fully automated app controls like drafting and clicking.",
              "Written completely inside memory-managed native C++ boundaries with JNI buffers to prevent JVM Garbage Collector execution stutters."
            ].map((detail) => (
              <li key={detail} className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm font-mono text-zinc-300 leading-relaxed">{detail}</p>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  );
}
