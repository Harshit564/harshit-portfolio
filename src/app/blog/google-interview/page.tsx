"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Heart, Share2 } from "lucide-react";

export default function GoogleInterviewArticle() {
  return (
    <div className="min-h-screen bg-black text-zinc-300 pt-24 pb-16 font-mono text-sm leading-relaxed">
      <div className="max-w-3xl mx-auto px-6 space-y-8">
        
        {/* Back Link */}
        <Link href="/#blog" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-white transition duration-300">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Articles</span>
        </Link>

        {/* Article Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-wider text-primary">
            <span>Interview</span>
            <span>•</span>
            <span>Android Design</span>
            <span>•</span>
            <span>System Design</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight font-sans">
            Preparing for Google Interviews
          </h1>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 border-b border-glass-border pb-6">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> December 05, 2025</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 7 min read</span>
            <span>By Harshit Singh</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-zinc-400">
          <p>
            Preparing for senior engineering interviews at FAANG, especially Google, requires a structured approach that goes beyond standard algorithmic practice. For Android specialists, you must show proficiency in both coding and specialized platform architectures.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Step 1: Algorithmic Foundations</h3>
          <p>
            Google's coding interviews test problem-solving, edge-case analysis, and complexity bounds. Key areas include:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Graph Algorithms</strong>: BFS, DFS, Dijkstra, topological sort (essential for dependency injection graph analysis).</li>
            <li><strong>Data Structures</strong>: Heaps, Tries, HashTables, and custom LRU Cache structures.</li>
            <li><strong>Dynamic Programming</strong>: Optimization problems and memoization strategies.</li>
          </ul>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Step 2: Android System Design</h3>
          <p>
            Unlike general backend design (where you discuss load balancers and sharding), mobile system design focuses on resource constraints, device hardware, and offline reliability. Interviewers will test:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Offline Sync Architectures</strong>: Designing local database cache sync algorithms that resolve sync conflicts (e.g. vector clocks).</li>
            <li><strong>Thread Synchronization</strong>: Preventing deadlock loops and optimizing binder message pools.</li>
            <li><strong>Image Loading Engines</strong>: Designing cache layers (Disk cache, Memory cache) and image downsampling algorithms to prevent OutOfMemory errors.</li>
          </ul>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Step 3: Android Platform Internals</h3>
          <p>
            To stand out, you must understand how AOSP works under the hood. Interviewers will ask you to explain:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>The lifecycle of a Binder transaction.</li>
            <li>How the Choreographer handles VSYNC signals to trigger layout passes.</li>
            <li>The execution boundaries of services, broadcast receivers, and application initialization.</li>
          </ul>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Summary</h3>
          <p>
            Senior engineering roles require a deep understanding of platform internals and system design. By mastering AOSP lifecycles, structured concurrency, and offline synchronization, you'll be well-prepared for senior mobile engineering interviews.
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-glass-border pt-8 flex justify-between items-center text-xs text-zinc-500">
          <button className="flex items-center gap-1.5 hover:text-white transition"><Heart className="h-4 w-4" /> Like Article</button>
          <button className="flex items-center gap-1.5 hover:text-white transition"><Share2 className="h-4 w-4" /> Share</button>
        </div>

      </div>
    </div>
  );
}
