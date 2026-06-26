"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Heart, Share2 } from "lucide-react";

export default function WearOSLessonsArticle() {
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
            <span>WearOS</span>
            <span>•</span>
            <span>Android Wear</span>
            <span>•</span>
            <span>Power Tuning</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight font-sans">
            Lessons Building WearOS Apps
          </h1>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 border-b border-glass-border pb-6">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> April 28, 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 8 min read</span>
            <span>By Harshit Singh</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-zinc-400">
          <p>
            Developing applications for smartwatches presents unique challenges compared to mobile phones. The foremost constraints are battery cell capacity and screen boundaries.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">The 15% Batter Saver Rule</h3>
          <p>
            Smartwatch battery capacities are typically under 450mAh. A poorly optimized background service drawing only 10mA extra current can drain the device in hours. We formulated constraints to restrict active CPU usage to transient intervals (under 5 seconds) during alerts.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Optimizing Watch Face Draw Cycles</h3>
          <p>
            When writing watch faces or Tiles, developers must respect the device Ambient Mode. In ambient state, the watch drops its refresh rate to 1 Hz. To save power, all anti-aliasing should be turned off, and colors should shift to solid black to turn off AMOLED screen pixels:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-purple-400">override fun</span> onAmbientModeChanged(inAmbientMode: Boolean) &#123;</div>
            <div className="pl-4"><span className="text-purple-400">super</span>.onAmbientModeChanged(inAmbientMode)</div>
            <div className="pl-4">paint.isAntiAlias = !inAmbientMode</div>
            <div className="pl-4">paint.color = <span className="text-purple-400">if</span> (inAmbientMode) Color.BLACK <span className="text-purple-400">else</span> Color.BLUE</div>
            <div className="pl-4">invalidate()</div>
            <div>&#125;</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Sensors & Telemetry Batches</h3>
          <p>
            Continuous polling of accelerometer or PPG (heart rate) sensor values keeps the application processor awake. Instead, use the Android sensor batch API to allow hardware sensor hubs to collect readings in hardware FIFOs and flush them to the app in batches every 10–20 minutes:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div>sensorManager.registerListener(</div>
            <div className="pl-4">sensorListener,</div>
            <div className="pl-4">sensor,</div>
            <div className="pl-4">SensorManager.SENSOR_DELAY_NORMAL,</div>
            <div className="pl-4"><span className="text-zinc-500">// Batch delivery period in microseconds (10 mins)</span></div>
            <div className="pl-4"><span className="text-emerald-400">600_000_000</span></div>
            <div>)</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Summary</h3>
          <p>
            Building for WearOS forces you to think like an embedded developer. By batching sensors, leveraging Ambient modes, and minimizing paint calculations, we build rich wearable experiences that run all day.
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
