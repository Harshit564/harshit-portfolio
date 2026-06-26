"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Heart, Share2 } from "lucide-react";

export default function CoroutinesVsThreadsArticle() {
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
            <span>Threading</span>
            <span>•</span>
            <span>System Design</span>
            <span>•</span>
            <span>JVM Concurrency</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight font-sans">
            Coroutines vs Threads
          </h1>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 border-b border-glass-border pb-6">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> January 14, 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 4 min read</span>
            <span>By Harshit Singh</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-zinc-400">
          <p>
            Many developers view coroutines simply as lightweight threads. While this is a helpful conceptual analogy, the underlying execution models are completely different.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">What is a Thread?</h3>
          <p>
            On the JVM and Android Runtime (ART), a thread maps directly to an Operating System kernel thread. Constructing a thread is an expensive operation:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>It allocates approximately 1MB of memory for its private call stack.</li>
            <li>It incurs OS-level context switching overhead as the kernel schedules CPU time slices.</li>
            <li>Threads block. When a thread awaits an IO response, it remains allocated, keeping its 1MB memory footprint inactive.</li>
          </ul>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">What is a Coroutine?</h3>
          <p>
            A coroutine is a compile-time state machine that executes on top of OS threads. It does not map directly to kernel threads. Instead of blocking, a coroutine suspends:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Memory overhead is negligible (around 1KB, mapping to state instance objects).</li>
            <li>Suspension releases the underlying thread, allowing other coroutines to execute on the same thread pool.</li>
            <li>When the suspended call completes, the compiler state machine schedules the remaining execution block back onto a dispatcher queue.</li>
          </ul>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-zinc-500">// Traditional blocking execution: locks thread</span></div>
            <div>Thread.sleep(<span className="text-emerald-400">1000</span>)</div>
            <br />
            <div><span className="text-zinc-500">// Non-blocking suspension: yields thread to other tasks</span></div>
            <div>delay(<span className="text-emerald-400">1000</span>)</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Lock Contention Analysis</h3>
          <p>
            In high-scale Android applications, allocating dozens of active threads leads to lock contention. Threads block each other waiting for common database locks, wasting battery and CPU time. 
          </p>
          <p>
            Coroutines avoid this by using cooperative scheduling. Suspending functions yield execution points, allowing a small pool of worker threads to coordinate thousands of tasks concurrently.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Summary</h3>
          <p>
            Threads are resource-heavy OS blocks that map to physical execution layers, whereas Coroutines are lightweight compiler-managed state machines. By embracing cooperative suspension, we maximize mobile processor utilization.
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
