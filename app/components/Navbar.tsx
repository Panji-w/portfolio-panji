"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["Home", "Projects", "About", "Contact"];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed left-1/2 -translate-x-1/2 top-8 z-50"
    >
      <div
        className="relative flex items-center justify-between px-6 py-3 
        rounded-full backdrop-blur-md border border-white/20 
        bg-white/5 shadow-lg"
        style={{
          boxShadow: "0 0 20px 4px rgba(100, 200, 255, 0.25)",
        }}
      >
        {/* Neon Outline Glow */}
        <div className="absolute inset-0 rounded-full border border-cyan-400 opacity-40 blur-[3px] animate-pulse" />

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-white/80 hover:text-cyan-300 transition-all"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-cyan-300 hover:text-white transition"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 bg-black/40 backdrop-blur-lg rounded-2xl border border-cyan-400/40 p-4 flex flex-col gap-2"
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-white/80 hover:text-cyan-300 transition-all"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
