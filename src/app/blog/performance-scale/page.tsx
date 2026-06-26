"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Heart, Share2 } from "lucide-react";

export default function PerformanceScaleArticle() {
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
            <span>Profiling</span>
            <span>•</span>
            <span>Low-Latency</span>
            <span>•</span>
            <span>AOSP</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight font-sans">
            Performance Engineering at Scale
          </h1>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 border-b border-glass-border pb-6">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> February 22, 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 9 min read</span>
            <span>By Harshit Singh</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-zinc-400">
          <p>
            When applications are deployed to hundreds of millions of devices, sub-optimal execution flows quickly scale into global performance concerns. High-scale optimization is not about minor adjustments; it is about establishing system tracing and profiling frameworks.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Diagnosing with Perfetto</h3>
          <p>
            Traditional logging (`Log.d`) modifies runtime execution speeds, masking true performance bottlenecks (an effect called the Observer Effect). Instead, we utilize system traces like Perfetto.
          </p>
          <p>
            Perfetto maps CPU scheduling, thread wakeups, lock contentions, and binder transactions onto a unified system timeline. This allows engineers to trace exactly where a thread stalls waiting for a binder transaction or disk lock.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Tuning the Layout Pass</h3>
          <p>
            A common source of frame drops (jank) is nesting complex view hierarchies, which leads to layout double-taxation (where child elements are measured twice during every draw cycle). In Jetpack Compose, while double taxation is architecturally prevented, you can still experience jank due to excessive recompositions:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-zinc-500">// Avoid: reading dynamic state inside layout pass directly</span></div>
            <div>@Composable</div>
            <div><span className="text-purple-400">fun</span> HeavyList(scrollState: LazyListState) &#123;</div>
            <div className="pl-4"><span className="text-zinc-500">// Reading value forces recomposition on every scroll pixel</span></div>
            <div className="pl-4"><span className="text-purple-400">val</span> isScrolled = scrollState.firstVisibleItemIndex &gt; 0</div>
            <div className="pl-4">Header(showGlow = isScrolled)</div>
            <div>&#125;</div>
            <br />
            <div><span className="text-zinc-500">// Fix: defer state read using lambda modifier functions</span></div>
            <div>Header(showGlow = &#123; scrollState.firstVisibleItemIndex &gt; 0 &#125;)</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Preventing Memory Leakage</h3>
          <p>
            Embedded mobile systems rely on garbage collection. Retaining reference pools inside static blocks, passing application contexts instead of component contexts, or neglecting to clean up background observer loops forces the system to run garbage collection frequently, causing micro-stuttering:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-zinc-500">// Leak Risk: retaining context in singleton observers</span></div>
            <div><span className="text-purple-400">class</span> LocationManager <span className="text-purple-400">private constructor</span>() &#123;</div>
            <div className="pl-4"><span className="text-purple-400">private val</span> listeners = mutableListOf&lt;LocationListener&gt;()</div>
            <div className="pl-4"><span className="text-purple-400">fun</span> register(listener: LocationListener) &#123; listeners.add(listener) &#125;</div>
            <div className="pl-4"><span className="text-purple-400">fun</span> unregister(listener: LocationListener) &#123; listeners.remove(listener) &#125;</div>
            <div>&#125;</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Summary</h3>
          <p>
            By leveraging system tracers (Perfetto), reducing rendering cycles with lazy lambda evaluations, and tracking memory leaks, we build systems that remain stable and responsive at scale.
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
