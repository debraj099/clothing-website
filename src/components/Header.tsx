"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";

const HOODIES = [
  { id: "archangel", name: "Archangel Hoodie" },
  { id: "celestial", name: "Celestial Hoodie" },
  { id: "blast",     name: "Blast Hoodie" },
  { id: "eclipse",   name: "Eclipse Hoodie" },
];

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = searchQuery.trim()
    ? HOODIES.filter((h) =>
        h.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleSelect = (id: string) => {
    setIsSearchOpen(false);
    setSearchQuery("");
    router.push(`/shop#${id}`);
  };

  const handleToggle = () => {
    setIsSearchOpen((prev) => !prev);
    setSearchQuery("");
  };

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed top-4 left-4 right-4 md:left-12 md:right-12 z-[100] flex items-center justify-between px-6 py-4 rounded-full backdrop-blur-md bg-white/5 border border-white/10 shadow-xl transition-all duration-300">
      {/* Brand Name */}
      <div className="font-serif text-2xl font-semibold tracking-wider text-white select-none cursor-pointer">
        <a href="/">Arch march.</a>
      </div>

      {/* Right Side: Navigation & Search */}
      <div className="flex items-center gap-6 md:gap-10">
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-sans text-xs md:text-sm font-medium tracking-widest text-white/80">
          <a href="/" className="hover:text-white transition-colors duration-300 uppercase">Home</a>
          <a href="/shop" className="hover:text-white transition-colors duration-300 uppercase">Shop</a>
          <a href="#about" className="hover:text-white transition-colors duration-300 uppercase">About</a>
        </nav>

        {/* Collapsible Search */}
        <div className="relative flex items-center">
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 200, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-visible mr-3"
              >
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Search hoodies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b border-white/40 text-white placeholder:text-white/40 focus:outline-none focus:border-white py-1 px-1 font-sans text-sm transition-colors duration-300"
                  autoFocus
                />

                {/* Dropdown Results */}
                <AnimatePresence>
                  {results.length > 0 && (
                    <motion.ul
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-3 w-56 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden z-[200]"
                    >
                      {results.map((hoodie) => (
                        <li key={hoodie.id}>
                          <button
                            onClick={() => handleSelect(hoodie.id)}
                            className="w-full text-left px-5 py-3 font-sans text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors duration-200 tracking-wide"
                          >
                            {hoodie.name}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={handleToggle}
            className="text-white/80 hover:text-white transition-colors duration-300 flex items-center justify-center"
            aria-label="Toggle search"
          >
            {isSearchOpen ? <X size={20} strokeWidth={1.5} /> : <Search size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
    </header>
  );
}
