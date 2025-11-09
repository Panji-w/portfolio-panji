"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "3D Portfolio Website",
      desc: "A Next.js portfolio integrated with Three.js and interactive 3D elements.",
      image: "/projects/portfolio3d.jpg",
      github: "https://github.com/yourusername/3d-portfolio",
    },
    {
      title: "Laravel Dashboard",
      desc: "An admin dashboard built with Laravel and TailwindCSS for seamless control.",
      image: "/projects/laravel-dashboard.jpg",
      github: "https://github.com/yourusername/laravel-dashboard",
    },
    {
      title: "React Native App",
      desc: "Cross-platform mobile app for tracking daily habits using React Native.",
      image: "/projects/react-native-app.jpg",
      github: "https://github.com/yourusername/react-native-app",
    },
    {
      title: "Python Data Visualizer",
      desc: "Interactive data visualization tool built with Python and Plotly.",
      image: "/projects/python-visualizer.jpg",
      github: "https://github.com/yourusername/python-visualizer",
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-[#000000] text-gray-200 flex flex-col items-center justify-center px-10 py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-6xl w-full"
      >
        <h2 className="text-4xl font-bold mb-6 text-white tracking-wide">
          Featured <span className="text-gray-400">Projects</span>
        </h2>

        <p className="text-gray-400 leading-relaxed mb-12 max-w-3xl">
          A selection of my favorite projects combining clean code, design
          precision, and smooth interaction across web, mobile, and backend.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.03,
                backgroundColor: "#111",
                borderColor: "#333",
              }}
              className="rounded-2xl bg-[#0f0f0f] border border-gray-800 shadow-lg overflow-hidden transition-all"
            >
              {/* Project Image */}
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover opacity-80 hover:opacity-100 transition duration-500"
                />
              </div>

              {/* Project Info */}
              <div className="p-5 flex flex-col justify-between min-h-[150px]">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition text-sm"
                >
                  <Github size={16} /> View Source
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Subtle animated glow */}
      <motion.div
        className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          repeatType: "mirror",
        }}
      />
    </section>
  );
}
