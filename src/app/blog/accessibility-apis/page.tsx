"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Calendar, Heart, Share2 } from "lucide-react";

export default function AccessibilityAPIsArticle() {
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
            <span>Accessibility</span>
            <span>•</span>
            <span>Android Dev</span>
            <span>•</span>
            <span>Automation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight font-sans">
            Android Accessibility APIs
          </h1>
          
          <div className="flex items-center gap-6 text-xs text-zinc-500 border-b border-glass-border pb-6">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> March 10, 2026</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> 5 min read</span>
            <span>By Harshit Singh</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-zinc-400">
          <p>
            The Android Accessibility Suite represents one of the most powerful system-level API sets in the AOSP landscape. Originally designed to assist users with motor or visual impairments, it is a highly capable foundation for macro tools, automated testing engines, and voice-assisted overlays.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">How the System Sees the Screen</h3>
          <p>
            When an Accessibility Service is active, the system builds an `AccessibilityNodeInfo` tree. Each node represents a UI element (text view, button, layout card) containing coordinates, class names, state (focusable, clickable), and content descriptions.
          </p>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Traversing and Interacting with Nodes</h3>
          <p>
            To perform actions programmatically, we crawl the hierarchy to locate target elements. Below is a helper demonstrating how to find an edit text box and insert text programmatically:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-purple-400">fun</span> insertTextIntoField(rootNode: AccessibilityNodeInfo, targetId: String, text: String) &#123;</div>
            <div className="pl-4"><span className="text-purple-400">val</span> nodes = rootNode.findAccessibilityNodeInfosByViewId(targetId)</div>
            <div className="pl-4"><span className="text-purple-400">if</span> (nodes.isNotEmpty()) &#123;</div>
            <div className="pl-8"><span className="text-purple-400">val</span> inputField = nodes[0]</div>
            <div className="pl-8"><span className="text-purple-400">val</span> arguments = Bundle().apply &#123;</div>
            <div className="pl-12">putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, text)</div>
            <div className="pl-8">&#125;</div>
            <div className="pl-8">inputField.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, arguments)</div>
            <div className="pl-4">&#125;</div>
            <div>&#125;</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Dispatching Custom Gestures</h3>
          <p>
            For advanced automations where actions aren't bound to specific click listeners, we can dispatch touch gestures (swipes, taps) to exact pixel coordinates using `GestureDescription`:
          </p>

          {/* Code block */}
          <div className="bg-zinc-950 border border-glass-border p-5 rounded-xl text-xs text-zinc-300 overflow-x-auto space-y-2">
            <div><span className="text-purple-400">fun</span> tapAtCoordinates(x: Float, y: Float) &#123;</div>
            <div className="pl-4"><span className="text-purple-400">val</span> path = Path().apply &#123; moveTo(x, y) &#125;</div>
            <div className="pl-4"><span className="text-purple-400">val</span> stroke = GestureDescription.StrokeDescription(path, 0L, 100L)</div>
            <div className="pl-4"><span className="text-purple-400">val</span> gesture = GestureDescription.Builder().addStroke(stroke).build()</div>
            <div className="pl-4">dispatchGesture(gesture, <span className="text-purple-400">null</span>, <span className="text-purple-400">null</span>)</div>
            <div>&#125;</div>
          </div>

          <h3 className="text-xl font-bold text-white mt-8 font-sans">Summary</h3>
          <p>
            Understanding the accessibility tree allows us to extend Android capability. When combined with voice inputs, it forms the exact pipeline we use to allow on-device voice services to interact with third-party applications.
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
