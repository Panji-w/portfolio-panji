"use client";

import Hero from "./components/Hero";
import About from "./components/About";

import Projects from "./components/Projects";
import InteractiveModel from "./components/InteractiveModel";
import ContactSection from "./components/ContactSection";


export default function Home() {
  return (
    <main className="bg-[#0e0e10] text-gray-200 min-h-screen overflow-hidden">
      <Hero />
      <About />
      <Projects />
      <ContactSection />
    </main>
  );
}
