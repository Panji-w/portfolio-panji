"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ProjectPage from "./ProjectPage";
import { projects } from "./ProjectData";

export default function ProjectBook() {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < projects.length - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-[#0c0c0f] to-[#1a1a1d] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_70%)]" />

      {/* Book frame */}
      <div className="relative w-[700px] h-[420px] bg-neutral-900 border-2 border-neutral-800 rounded-xl shadow-[0_0_50px_rgba(255,255,255,0.05)] overflow-hidden flex z-10">
        {/* Left Page */}
        <div className="w-1/2 h-full border-r border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950" />

        {/* Right Page (animated content) */}
        <div className="w-1/2 h-full bg-gradient-to-tl from-neutral-950 to-neutral-900 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0 pointer-events-none"
            >
              {/* enable interactivity only inside page content */}
              <div className="pointer-events-auto">
                <ProjectPage {...projects[currentPage]} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Book spine shadow */}
        <div className="absolute left-1/2 top-0 w-[3px] h-full bg-gradient-to-b from-neutral-800 to-neutral-900 shadow-[inset_0_0_10px_rgba(0,0,0,0.6)]" />
      </div>

      {/* Controls */}
      <div className="flex gap-6 mt-8 z-20">
        <button
          onClick={prevPage}
          disabled={currentPage === 0}
          className="px-5 py-2 text-sm rounded-md bg-neutral-800 border border-neutral-700 text-neutral-300 hover:bg-neutral-700 transition disabled:opacity-30"
        >
          ← Prev
        </button>
        <button
          onClick={nextPage}
          disabled={currentPage === projects.length - 1}
          className="px-5 py-2 text-sm rounded-md bg-neutral-800 border border-neutral-700 text-neutral-300 hover:bg-neutral-700 transition disabled:opacity-30"
        >
          Next →
        </button>
      </div>

      {/* Decorative glow */}
      <div className="absolute -bottom-20 w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full" />
    </div>
  );
}
