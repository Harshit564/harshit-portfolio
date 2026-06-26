"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Activity, Heart, Calendar, ShieldCheck } from "lucide-react";

export default function HealthcareCaseStudy() {
  const metrics = [
    { label: "Vitals Telemetry", value: "Realtime", desc: "Under 100ms sync loops" },
    { label: "Active Bookings", value: "10K+", desc: "Daily appointments coordinated" },
    { label: "DB Availability", value: "99.99%", desc: "Hosted on high-scale cloud" },
    { label: "Setup Overhead", value: "-85%", desc: "Reduced booking scheduling friction" },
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
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/5 px-4 py-1.5 text-xs font-mono text-red-400">
            <span>Health & Telemetry Systems</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">Healthcare Platform</h1>
          <p className="text-zinc-400 text-lg font-mono leading-relaxed">
            A comprehensive patient management portal, vital telemetry visualizer, and COVID tracker connecting users with clinicians using secure pipelines.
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

        {/* CSS Mockup */}
        <div className="space-y-4">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Patient Portal Mockup</h2>
          <div className="rounded-2xl border border-glass-border bg-[#030303] p-6 flex items-center justify-center">
            {/* Mobile Frame */}
            <div className="w-full max-w-sm border border-zinc-800 rounded-3xl bg-[#080808] p-4 shadow-2xl space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-glass-border">
                <span className="text-xs font-mono font-bold text-white">TeleHealth Dashboard</span>
                <Heart className="h-4 w-4 text-red-500 animate-pulse" />
              </div>

              {/* Patient Profile */}
              <div className="bg-zinc-950 border border-glass-border p-3 rounded-xl flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-primary/25 border border-primary/30 flex items-center justify-center font-bold text-xs text-primary">
                  JD
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">John Doe</h4>
                  <p className="text-[10px] text-zinc-500 font-mono">Patient ID: #9832-U</p>
                </div>
              </div>

              {/* Vitals Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-950 border border-glass-border p-3 rounded-xl space-y-1">
                  <span className="text-[9px] text-zinc-500 uppercase font-mono">Heart Rate</span>
                  <p className="text-lg font-bold text-red-500 font-mono">72 BPM</p>
                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 w-[70%]" />
                  </div>
                </div>
                <div className="bg-zinc-950 border border-glass-border p-3 rounded-xl space-y-1">
                  <span className="text-[9px] text-zinc-500 uppercase font-mono">SpO2 Level</span>
                  <p className="text-lg font-bold text-blue-400 font-mono">98%</p>
                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 w-[95%]" />
                  </div>
                </div>
              </div>

              {/* Upcoming Appointment */}
              <div className="bg-primary/5 border border-primary/20 p-3 rounded-xl space-y-2">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-primary font-bold">Upcoming Consultation</span>
                  <span className="text-zinc-500">Tomorrow, 10:00 AM</span>
                </div>
                <p className="text-xs font-bold text-white">Dr. Sarah Jenkins (Cardiologist)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Architecture */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-tight text-white">Security & Scale</h3>
          <p className="text-zinc-400 font-mono text-sm leading-relaxed">
            The platform is built with cross-platform Flutter applications to align logic between iOS and Android. Patient data is encrypted at rest and in transit, utilizing secure Firebase rules mapped with cloud-side Python telemetry verification pipelines.
          </p>
          <div className="p-5 rounded-xl border border-glass-border bg-[#030303] flex flex-col space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span className="text-white font-bold">HIPAA-Aligned Logging</span>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Implemented patient audit trails tracking clinician data reads, validating access credentials via serverless functions before exposing Firestore record endpoints.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
