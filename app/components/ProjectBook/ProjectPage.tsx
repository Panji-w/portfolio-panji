"use client";
import { motion } from "framer-motion";

interface ProjectPageProps {
  title: string;
  description: string;
  tech: string[];
  link: string;
}

export default function ProjectPage({ title, description, tech, link }: ProjectPageProps) {
  return (
    <div className="flex flex-col justify-between h-full px-10 py-8 text-neutral-100">
      <div>
        <h2 className="text-3xl font-bold mb-2 text-amber-200">{title}</h2>
        <p className="text-neutral-300 text-base mb-4 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <span
              key={t}
              className="text-xs font-medium px-3 py-1 bg-neutral-800 border border-neutral-700 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="self-end text-amber-300 hover:text-amber-100 transition"
      >
        ➜ View Project
      </a>
    </div>
  );
}
