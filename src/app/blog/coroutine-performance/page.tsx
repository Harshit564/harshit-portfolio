"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Heart, Share2 } from "lucide-react";

export default function CoroutinePerformanceArticle() {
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
            <span>Kotlin</span>
            <span>•</span>
            <span>Concurrency</span>
            <span>•</span>
            <span>Performance</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight font-sans">
            How Kotlin Coroutines Improved Performance by 60%
          </h1>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 border-b border-glass-border pb-6">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> May 15, 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 6 min read</span>
            <span>By Harshit Singh</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-zinc-400">
          <p>
            Startup latency is one of the most critical factors influencing user retention on Android platforms. During my time at Samsung, we noticed that initializing complex voice engines could take up to 800ms due to blocking system calls, disk reads, and JNI integrations.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">The Bottleneck: Thread Pool Contention</h3>
          <p>
            Initially, the background processing relied on traditional Thread Pools (`Executors.newFixedThreadPool()`). While this did move work off the Main (UI) thread, it created high thread contention. Threads spent significant time sleeping, waking, and context switching.
          </p>
          <p>
            When context switches occur frequently on embedded mobile processors (such as Exynos ARM chips), the L1/L2 cache lines get invalidated constantly, wasting CPU cycles on state restoration.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">The Solution: Custom Dispatchers & Structured Concurrency</h3>
          <p>
            We refactored the entire initialization framework to use Kotlin Coroutines. Instead of binding task loops to generic `Dispatchers.IO` (which scales up to 64 threads by default and incurs context overhead), we declared a dedicated thread pool scaled to the device's CPU core count:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-purple-400">val</span> coreCount = Runtime.getRuntime().availableProcessors()</div>
            <div><span className="text-purple-400">val</span> customDispatcher = Executors.newFixedThreadPool(</div>
            <div className="pl-4">coreCount,</div>
            <div className="pl-4">ThreadFactory &#123; runnable <span className="text-purple-400">-&gt;</span></div>
            <div className="pl-8">Thread(runnable, <span className="text-emerald-400">"VoiceInit-Thread"</span>).apply &#123; priority = Thread.MAX_PRIORITY &#125;</div>
            <div className="pl-4">&#125;</div>
            <div>).asCoroutineDispatcher()</div>
          </div>

          <p>
            By restricting the thread count to the core count, we aligned the dispatcher execution precisely with hardware parallelism, almost entirely eliminating CPU core context switching.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Applying Structured Concurrency</h3>
          <p>
            We used `coroutineScope` and `async` to run non-dependent voice components in parallel, merging results once all sub-systems prepared their cache arrays:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-purple-400">suspend fun</span> initializeVoiceEngine() = coroutineScope &#123;</div>
            <div className="pl-4"><span className="text-purple-400">val</span> acoustics = async(customDispatcher) &#123; loadAcousticModel() &#125;</div>
            <div className="pl-4"><span className="text-purple-400">val</span> vocabulary = async(customDispatcher) &#123; loadVocabulary() &#125;</div>
            <div className="pl-4"><span className="text-purple-400">val</span> triggers = async(customDispatcher) &#123; loadWakeWords() &#125;</div>
            <br />
            <div className="pl-4"><span className="text-zinc-500">// Await parallel completions</span></div>
            <div className="pl-4">VoiceAssembler.assemble(acoustics.await(), vocabulary.await(), triggers.await())</div>
            <div>&#125;</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">The Outcome</h3>
          <p>
            The transition from traditional thread pools to structured coroutines with core-aligned dispatchers resulted in a <strong>60% reduction in voice model startup latency</strong> (dropping from 820ms to 328ms). Profiling logs in Perfetto verified that CPU thread lock contention fell from 38% to near zero, leading to a highly responsive experience.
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
