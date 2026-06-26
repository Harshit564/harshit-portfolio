"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Earth3D from "./Earth3D";
import { Send, MapPin, Check, Mail, Server } from "lucide-react";

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
    }, 1500);
  };

  const opportunities = ["Senior Android Engineer", "SDE-2", "Platform Engineer", "AI Engineer"];

  return (
    <section id="contact" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      {/* Grid container */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Contact Form & Availability */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Contact</h2>
            <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Let's Build Something</h3>
            <p className="text-zinc-500 font-mono text-sm max-w-lg">
              Currently available for senior mobile roles, on-device AI implementations, and systems optimization.
            </p>
          </div>

          {/* Availability Card */}
          <div className="p-6 rounded-xl border border-glass-border bg-[#030303]/90 space-y-4 shadow-lg">
            <span className="text-[10px] font-mono uppercase text-zinc-500 tracking-wider">Open Opportunities</span>
            <div className="flex flex-wrap gap-2">
              {opportunities.map((role) => (
                <span
                  key={role}
                  className="text-xs font-mono text-white bg-primary/10 border border-primary/20 px-3 py-1 rounded-full font-semibold"
                >
                  {role}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 pt-2 border-t border-glass-border">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Bangalore, India (Open to Remote / Hybrid / Relocation)</span>
            </div>
          </div>

          {/* Connection Form */}
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-zinc-500">Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="John Doe"
                  className="w-full bg-zinc-950 border border-glass-border focus:border-primary/50 text-white placeholder-zinc-700 px-4 py-3 rounded-lg outline-none transition"
                />
              </div>
              <div className="space-y-1">
                <label className="text-zinc-500">Email Address</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-zinc-950 border border-glass-border focus:border-primary/50 text-white placeholder-zinc-700 px-4 py-3 rounded-lg outline-none transition"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-zinc-500">Message</label>
              <textarea
                rows={4}
                required
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                placeholder="Let's discuss opportunities..."
                className="w-full bg-zinc-950 border border-glass-border focus:border-primary/50 text-white placeholder-zinc-700 px-4 py-3 rounded-lg outline-none transition resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending" || status === "success"}
              className="flex items-center justify-center gap-2 rounded-lg bg-white hover:bg-zinc-200 text-black px-6 py-3.5 font-bold uppercase tracking-wider transition duration-300 w-full sm:w-auto disabled:bg-zinc-800 disabled:text-zinc-500"
            >
              {status === "idle" && (
                <>
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </>
              )}
              {status === "sending" && <span>Processing Transmission...</span>}
              {status === "success" && (
                <>
                  <span>Message Sent Successfully</span>
                  <Check className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: 3D Globe Canvas */}
        <div className="lg:col-span-5 h-[300px] sm:h-[400px] flex items-center justify-center relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,124,255,0.02),transparent_70%)] pointer-events-none" />
          <Earth3D />
        </div>

      </div>
    </section>
  );
}
