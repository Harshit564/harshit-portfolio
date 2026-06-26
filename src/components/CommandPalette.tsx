"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, FileText, Briefcase, Code, BookOpen, User, Phone, Trophy, Search, ChevronRight } from "lucide-react";

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const itemsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const items = [
    { name: "About Me", id: "about", icon: User, action: () => scrollToSection("about") },
    { name: "Skills & Core Technologies", id: "skills", icon: Code, action: () => scrollToSection("skills") },
    { name: "Samsung Experience", id: "experience", icon: Briefcase, action: () => scrollToSection("experience") },
    { name: "Featured Projects", id: "projects", icon: Code, action: () => scrollToSection("projects") },
    { name: "Technical Roadmap", id: "journey", icon: Briefcase, action: () => scrollToSection("journey") },
    { name: "Achievements & Awards", id: "achievements", icon: Trophy, action: () => scrollToSection("achievements") },
    { name: "Blog / Articles", id: "blog", icon: BookOpen, action: () => scrollToSection("blog") },
    { name: "Recruiter Section (ATS Resume)", id: "recruiter", icon: FileText, action: () => { setIsOpen(false); router.push("/recruiter"); } },
    { name: "Interactive Dev Terminal", id: "terminal", icon: Terminal, action: () => { setIsOpen(false); router.push("/terminal"); } },
    { name: "Contact & Availability", id: "contact", icon: Phone, action: () => scrollToSection("contact") },
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (window.location.pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  useEffect(() => {
    const handleNavigation = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };
    window.addEventListener("keydown", handleNavigation);
    return () => window.removeEventListener("keydown", handleNavigation);
  }, [isOpen, filteredItems, selectedIndex]);

  return (
    <>
      {/* Global Command Palette trigger hint at the bottom right */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 rounded-full border border-glass-border bg-black/80 px-4 py-2 text-xs font-mono text-gray-400 hover:border-primary hover:text-white transition duration-300 backdrop-blur-md shadow-lg"
        >
          <span>Press</span>
          <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-300">Ctrl + K</kbd>
          <span>to navigate</span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -10 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="relative w-full max-w-xl overflow-hidden rounded-xl border border-glass-border bg-[#030303]/95 p-4 shadow-[0_0_50px_rgba(79,124,255,0.1)] backdrop-blur-2xl m-4"
            >
              <div className="flex items-center gap-3 border-b border-glass-border pb-3">
                <Search className="h-5 w-5 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="flex-1 bg-transparent text-md text-white placeholder-gray-500 outline-none"
                />
                <kbd className="hidden sm:inline-block rounded border border-glass-border px-1.5 py-0.5 text-xs text-gray-500 font-mono">
                  ESC
                </kbd>
              </div>

              <div 
                ref={itemsContainerRef}
                className="mt-4 max-h-[300px] overflow-y-auto pr-1"
              >
                {filteredItems.length === 0 ? (
                  <p className="py-8 text-center text-sm text-gray-500 font-mono">No actions found matching "{search}"</p>
                ) : (
                  <ul className="space-y-1">
                    {filteredItems.map((item, index) => {
                      const Icon = item.icon;
                      const isSelected = index === selectedIndex;
                      return (
                        <li key={item.id}>
                          <button
                            onClick={item.action}
                            className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm transition duration-150 ${
                              isSelected 
                                ? "bg-glass-hover text-white border-l-2 border-primary" 
                                : "text-gray-400 hover:text-white"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className={`h-4 w-4 transition-colors ${isSelected ? "text-primary" : "text-gray-500"}`} />
                              <span className="font-mono">{item.name}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {isSelected && <span className="text-[10px] uppercase font-mono text-primary font-semibold">Execute</span>}
                              <ChevronRight className={`h-4 w-4 transition-transform ${isSelected ? "text-primary translate-x-1" : "text-gray-600"}`} />
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div className="mt-4 border-t border-glass-border pt-3 flex justify-between text-[10px] font-mono text-gray-500">
                <span>Use <kbd className="text-gray-400">↑↓</kbd> keys to navigate</span>
                <span>Press <kbd className="text-gray-400">Enter</kbd> to select</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
