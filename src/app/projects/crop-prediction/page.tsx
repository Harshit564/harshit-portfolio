"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Sun, Droplets, Thermometer, CheckCircle } from "lucide-react";

export default function CropPredictionCaseStudy() {
  const metrics = [
    { label: "Predictive Accuracy", value: "95.4%", desc: "Scikit-Learn Random Forest model" },
    { label: "IoT Data Sync", value: "Realtime", desc: "CoAP/MQTT sensor telemetry" },
    { label: "NPK Analytics", value: "3 Channels", desc: "Nitrogen, Phosphorus, Potassium logs" },
    { label: "Inference Time", value: "<85ms", desc: "Hosted Django REST endpoint" },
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
          <div className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-1.5 text-xs font-mono text-green-400">
            <span>Precision Agriculture & IoT</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">Crop Prediction</h1>
          <p className="text-zinc-400 text-lg font-mono leading-relaxed">
            An IoT-driven farming portal powered by machine learning algorithms that recommend optimal crop selection based on dynamic NPK soil sensors and atmospheric logs.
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
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">IoT Sensor Dashboard Mockup</h2>
          <div className="rounded-2xl border border-glass-border bg-[#030303] p-6 flex items-center justify-center">
            {/* Mobile App View */}
            <div className="w-full max-w-sm border border-zinc-800 rounded-3xl bg-[#080808] p-4 shadow-2xl space-y-4 font-mono">
              <div className="flex justify-between items-center pb-2 border-b border-glass-border">
                <span className="text-xs font-bold text-white uppercase">CropPredict IoT</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              </div>

              {/* Gauges Grid */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="bg-zinc-950 p-2.5 rounded-xl border border-glass-border">
                  <span className="text-[9px] text-zinc-500">Nitrogen</span>
                  <p className="text-sm font-bold text-emerald-400">42 mg/kg</p>
                </div>
                <div className="bg-zinc-950 p-2.5 rounded-xl border border-glass-border">
                  <span className="text-[9px] text-zinc-500">Phosp.</span>
                  <p className="text-sm font-bold text-emerald-400">28 mg/kg</p>
                </div>
                <div className="bg-zinc-950 p-2.5 rounded-xl border border-glass-border">
                  <span className="text-[9px] text-zinc-500">Potassium</span>
                  <p className="text-sm font-bold text-emerald-400">50 mg/kg</p>
                </div>
              </div>

              {/* Weather Data */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-zinc-950 border border-glass-border p-3 rounded-xl flex items-center gap-2">
                  <Thermometer className="h-4 w-4 text-orange-400" />
                  <div>
                    <span className="text-[8px] text-zinc-500">Temp</span>
                    <p className="text-white font-bold">28.4°C</p>
                  </div>
                </div>
                <div className="bg-zinc-950 border border-glass-border p-3 rounded-xl flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-400" />
                  <div>
                    <span className="text-[8px] text-zinc-500">Humidity</span>
                    <p className="text-white font-bold">62%</p>
                  </div>
                </div>
              </div>

              {/* Output Prediction Recommendation */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl space-y-1">
                <span className="text-[9px] text-emerald-500 uppercase font-bold">Model Verdict</span>
                <h4 className="text-sm font-bold text-white">Recommended Crop: Maize</h4>
                <p className="text-[9px] text-zinc-500">Optimal soil and climatic compatibility detected.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Crop Prediction Architecture details */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold tracking-tight text-white">Algorithm & Model Selection</h3>
          <p className="text-zinc-400 font-mono text-sm leading-relaxed">
            The solution utilizes an ensemble learning algorithm (Random Forest Classifier) trained on historical agricultural datasets compiling soil pH, NPK, temperature, rainfall, and humidity logs. The trained model is served via a Python Django REST API that receives real-time ESP32 micro-controller sensor updates.
          </p>
          <ul className="space-y-3">
            {[
              "Configured ESP32 micro-controller configurations using NPK electrochemical soil probes, compiling sensors logs dynamically.",
              "Designed light-weight Django API endpoints utilizing custom rate-limiting protocols to support high-frequency sensor streams.",
              "Validated recommendation models under cross-validation runs, achieving 95.4% accuracy across 22 distinct crop categories.",
              "Created Flutter cross-platform applications providing visual soil dashboard analytics and graphical trends over historical logs."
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
