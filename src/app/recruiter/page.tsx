"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Download, Shield, Sparkles, Database, CheckCircle, FileText } from "lucide-react";

export default function RecruiterPage() {
  const strengths = [
    { title: "Android Expert", desc: "AOSP, NDK core libraries, custom views, Jetpack lifecycle management, custom OS service binds." },
    { title: "AI Experience", desc: "Local model optimization, TFLite integration, GPU parallel computations, on-device offline voice processing." },
    { title: "Performance Engineering", desc: "Startup latency tracing (Perfetto), memory profiling (LeakCanary), CPU cycle lock reductions." },
    { title: "Production Scale", desc: "Shipping features running on hundreds of millions of Samsung Galaxy devices worldwide." },
    { title: "Samsung Experience", desc: "Working in intensive high-scale R&D environments coordinating critical platform voice engines." },
    { title: "Strong Ownership", desc: "Proven track record driving features from ideation to production deployments independently." },
    { title: "System Design", desc: "Clean architecture pipelines, SOLID concepts, concurrent data streams, offline sync databases." },
    { title: "Product Mindset", desc: "Balancing code optimizations with user experience metrics (reducing user friction by 75%)." },
  ];

  const handleDownload = () => {
    // Generate a simple resume file text and download it
    const fileContent = `HARSHIT SINGH - Senior Android Engineer & Performance Expert\n\nContact: harshitsingh.dev | Bangalore, India\n\nEXPERIENCE:\nSenior Software Engineer - Samsung R&D (March 2024 - Present)\n- Led Kotlin Coroutine restructuring, achieving 60% latency reduction.\n- Integrated on-device voice AI models using NDK OpenCL GPU pipelines.\n- Developed power-saving routines for WearOS, reducing idle power by 15%.\n\nSKILLS:\nAndroid, Kotlin, C++, NDK, WearOS, TensorFlow Lite, OpenCL, Concurrency, System Design, Cloud`;
    const blob = new Blob([fileContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Harshit_Singh_Android_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition duration-300">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-glass-border pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-mono text-primary">
              <FileText className="h-3.5 w-3.5" />
              <span>Dedicated Recruiter Portal</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">Why Hire Me?</h1>
            <p className="text-zinc-500 font-mono text-sm max-w-xl">
              An overview of key competencies, production scale milestones, and resume download.
            </p>
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 rounded-lg bg-white text-black hover:bg-zinc-200 font-mono text-xs px-6 py-3 font-semibold uppercase tracking-wider transition duration-300 shadow-[0_0_30px_rgba(255,255,255,0.08)] hover:scale-102 self-start md:self-center"
          >
            <Download className="h-4 w-4" />
            <span>Download ATS Resume</span>
          </button>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {strengths.map((strength) => (
            <div
              key={strength.title}
              className="p-6 rounded-xl border border-glass-border bg-[#030303]/90 space-y-3 shadow-md"
            >
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle className="h-4.5 w-4.5 text-primary shrink-0" />
                <span>{strength.title}</span>
              </h3>
              <p className="text-zinc-500 font-mono text-xs leading-relaxed">
                {strength.desc}
              </p>
            </div>
          ))}
        </div>

        {/* ATS-Optimized Resume View */}
        <div className="space-y-6 pt-6">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">ATS-Optimized Resume Preview</h2>
          
          <div className="rounded-xl border border-glass-border bg-[#050505] p-8 space-y-8 text-zinc-400 font-mono text-xs leading-relaxed">
            {/* Header */}
            <div className="border-b border-glass-border pb-6 text-center space-y-2">
              <h3 className="text-xl font-bold text-white font-sans">HARSHIT SINGH</h3>
              <p className="text-zinc-500">Senior Android Engineer & Performance Architect</p>
              <p className="text-[10px] text-zinc-600">Bangalore, India | harshitsingh.dev | harshit.engineer</p>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white border-b border-glass-border/40 pb-1">EXPERIENCE</h4>
              
              <div className="space-y-2">
                <div className="flex justify-between font-bold text-zinc-300">
                  <span>Senior Software Engineer - Samsung Electronics R&D</span>
                  <span>March 2024 - Present</span>
                </div>
                <ul className="list-disc pl-5 space-y-1.5 text-zinc-500">
                  <li>Engineered Bixby AI platforms, integrating voice commands with native Android services.</li>
                  <li>Refactored concurrency models using Kotlin Coroutines, leading to a 60% reduction in background thread startup latency.</li>
                  <li>Optimized WearOS power-efficiency draw loops on Galaxy Watches, extending battery cycles by 15%.</li>
                  <li>Designed graphics processing pipelines using OpenCL parallel computation scripts on embedded mobile GPUs.</li>
                </ul>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white border-b border-glass-border/40 pb-1">TECHNICAL SKILLS</h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-zinc-500">
                <div>
                  <span className="font-bold text-zinc-400">Languages:</span>
                  <p>Kotlin, Java, C++, Python</p>
                </div>
                <div>
                  <span className="font-bold text-zinc-400">Mobile Native:</span>
                  <p>Android SDK, NDK, AOSP, WearOS</p>
                </div>
                <div>
                  <span className="font-bold text-zinc-400">Concurrency & GPU:</span>
                  <p>Coroutines, OpenCL, Shaders</p>
                </div>
                <div>
                  <span className="font-bold text-zinc-400">Architecture & Tools:</span>
                  <p>System Design, Git, Docker, AWS</p>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
