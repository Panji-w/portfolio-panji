"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  pinColor: string;
};

const projects: Project[] = [
  { id: 1, title: "Weather App", description: "A sleek weather forecast app with animated icons and location search.", image: "/projects/project1.jpg", pinColor: "#f87171" },
  { id: 2, title: "Portfolio Site", description: "Personal portfolio with 3D hero and smooth transitions.", image: "/projects/project2.jpg", pinColor: "#facc15" },
  { id: 3, title: "Game Dashboard", description: "A game dashboard UI inspired by cyberpunk interface.", image: "/projects/project3.jpg", pinColor: "#4ade80" },
  { id: 4, title: "Chatbot UI", description: "React Native chatbot app with mood tracking.", image: "/projects/project4.jpg", pinColor: "#60a5fa" },
  { id: 5, title: "EcoWorld", description: "Interactive website about renewable energy and climate change.", image: "/projects/project5.jpg", pinColor: "#a78bfa" },
  { id: 6, title: "Foodie Web", description: "Restaurant portfolio site with WordPress integration.", image: "/projects/project6.jpg", pinColor: "#fb923c" },
  { id: 7, title: "Simple RPG Demo", description: "Mini game prototype built with Phaser.js.", image: "/projects/project7.jpg", pinColor: "#f472b6" },
  { id: 8, title: "Mood Journal", description: "Daily mood-tracking web app with AI chatbot.", image: "/projects/project8.jpg", pinColor: "#38bdf8" },
];

const Pinboard: React.FC = () => {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section className="relative z-10 w-full min-h-screen bg-gradient-to-b from-[#2b241f] to-[#1a1815] flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      <h2 className="text-3xl md:text-4xl font-semibold text-white mb-8 drop-shadow-lg">
        My Projects 📌
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 pb-20">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50, rotate: (Math.random() * 6 - 3).toFixed(2) }}
            animate={{ opacity: 1, y: 0, rotate: (Math.random() * 6 - 3).toFixed(2) }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            whileHover={{ rotate: Math.random() * 2 - 1, y: -5 }}
            onClick={() => setSelected(project)}
            className="relative bg-white/90 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition-transform origin-center"
            style={{ transform: `rotate(${(Math.random() * 6 - 3).toFixed(2)}deg)` }}
          >
            <div
              className="absolute w-4 h-4 rounded-full top-2 left-1/2 -translate-x-1/2 shadow-md"
              style={{
                backgroundColor: project.pinColor,
                boxShadow: `0 2px 4px ${project.pinColor}55`,
              }}
            ></div>

            <img
              src={project.image}
              alt={project.title}
              className="w-full h-40 object-cover rounded-t-md"
            />
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800">
                {project.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {selected && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="bg-[#fefefe] rounded-xl shadow-2xl max-w-md w-11/12 relative p-6 text-center"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-gray-800">
              {selected.title}
            </h3>
            <p className="text-gray-600 mt-2">{selected.description}</p>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Pinboard;
