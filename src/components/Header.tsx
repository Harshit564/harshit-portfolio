"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Terminal, FileText, Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "About", href: "/#about" },
    { name: "Skills", href: "/#skills" },
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
    { name: "Journey", href: "/#journey" },
    { name: "Blog", href: "/#blog" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-glass-border bg-black/80 py-3 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-xl font-bold font-mono tracking-tighter text-white">
            H<span className="text-primary group-hover:text-white transition duration-300">S</span>
          </span>
          <span className="text-xs font-mono text-zinc-500 hidden sm:inline-block">/ android expert</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-white transition duration-200"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/recruiter"
            className="flex items-center gap-1.5 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-xs font-mono text-gray-300 hover:border-primary hover:text-white transition duration-300"
          >
            <FileText className="h-3.5 w-3.5 text-primary" />
            <span>Recruiter</span>
          </Link>
          <Link
            href="/terminal"
            className="flex items-center gap-1.5 rounded-full border border-glass-border bg-glass px-4 py-1.5 text-xs font-mono text-gray-300 hover:border-primary hover:text-white transition duration-300"
          >
            <Terminal className="h-3.5 w-3.5 text-primary" />
            <span>Terminal</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <Link
            href="/terminal"
            className="p-2 rounded-full border border-glass-border text-gray-400 hover:text-white transition"
          >
            <Terminal className="h-4 w-4 text-primary" />
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full border border-glass-border text-gray-400 hover:text-white transition"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden fixed top-[56px] left-0 right-0 bottom-0 bg-black/95 z-30 border-t border-glass-border flex flex-col p-6 space-y-6">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-mono text-gray-300 hover:text-white"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="border-t border-glass-border pt-6 flex flex-col space-y-3">
            <Link
              href="/recruiter"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg border border-glass-border bg-zinc-900 py-3 text-sm font-mono text-gray-300 hover:text-white"
            >
              <FileText className="h-4 w-4 text-primary" />
              <span>Recruiter Panel</span>
            </Link>
            <Link
              href="/terminal"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg border border-glass-border bg-zinc-900 py-3 text-sm font-mono text-gray-300 hover:text-white"
            >
              <Terminal className="h-4 w-4 text-primary" />
              <span>Dev Terminal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
