"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BookOpen, Calendar, Clock, ChevronRight } from "lucide-react";

export default function BlogSection() {
  const articles = [
    {
      slug: "coroutine-performance",
      title: "How Kotlin Coroutines Improved Performance by 60%",
      desc: "Deep dive into custom thread pools, dispatcher mapping, and coroutine execution boundaries at Samsung R&D.",
      date: "May 15, 2026",
      readTime: "6 min read",
      tags: ["Kotlin", "Concurrency", "Performance"],
    },
    {
      slug: "wearos-lessons",
      title: "Lessons Building WearOS Apps",
      desc: "Managing screen draw cycles, CPU states, ambient modes, and power constraints on Samsung Galaxy Watches.",
      date: "April 28, 2026",
      readTime: "8 min read",
      tags: ["WearOS", "IoT", "Mobile UI"],
    },
    {
      slug: "accessibility-apis",
      title: "Android Accessibility APIs",
      desc: "Leveraging Native Accessibility Node Queries to automate cross-application actions and build voice macros.",
      date: "March 10, 2026",
      readTime: "5 min read",
      tags: ["Accessibility", "Android APIs"],
    },
    {
      slug: "performance-scale",
      title: "Performance Engineering at Scale",
      desc: "Tracing memory heap boundaries, debugging frame drops using Perfetto, and mapping AOSP service boundaries.",
      date: "February 22, 2026",
      readTime: "9 min read",
      tags: ["Profiling", "Low-Latency", "AOSP"],
    },
    {
      slug: "coroutines-vs-threads",
      title: "Coroutines vs Threads",
      desc: "Why traditional thread pools create massive lock contention compared to structured coroutine schedulers on mobile chips.",
      date: "January 14, 2026",
      readTime: "4 min read",
      tags: ["Threading", "System Design"],
    },
    {
      slug: "google-interview",
      title: "Preparing for Google Interviews",
      desc: "Roadmap to mastering System Design, concurrency models, low-level Android frameworks, and algorithmic tests.",
      date: "December 05, 2025",
      readTime: "7 min read",
      tags: ["Interview", "Algorithms", "System Design"],
    },
  ];

  return (
    <section id="blog" className="relative w-full py-24 md:py-32 bg-black border-t border-glass-border">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary font-bold">Insights</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Technical Articles</h3>
          <p className="text-zinc-500 font-mono text-sm max-w-md mx-auto">
            Insights on performance optimization, concurrent scheduling, and WearOS platform engineering.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.div
              key={article.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col h-full rounded-xl border border-glass-border bg-[#030303]/90 hover:border-primary/40 hover:bg-glass p-6 transition duration-300 relative"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />

              <div className="flex-grow space-y-4">
                {/* Meta details */}
                <div className="flex items-center gap-4 text-[10px] font-mono text-zinc-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h4 className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition duration-300">
                  {article.title}
                </h4>

                {/* Description */}
                <p className="text-zinc-500 font-mono text-xs leading-relaxed line-clamp-3">
                  {article.desc}
                </p>
              </div>

              {/* Action and tags */}
              <div className="mt-8 pt-4 border-t border-glass-border flex justify-between items-center">
                <div className="flex gap-1">
                  {article.tags.slice(0, 2).map((t) => (
                    <span key={t} className="text-[9px] font-mono text-zinc-500 bg-zinc-900/60 px-2 py-0.5 rounded border border-glass-border">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${article.slug}`}
                  className="flex items-center gap-1 text-xs font-mono text-zinc-400 group-hover:text-white transition duration-300"
                >
                  <span>Read</span>
                  <ChevronRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
