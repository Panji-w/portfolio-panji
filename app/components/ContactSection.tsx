"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message sent (simulation)");
  };

  return (
    <section className="relative w-full min-h-screen bg-[#000000] text-gray-200 flex flex-col items-center justify-center px-10">
      {/* ===== CONTACT FORM ===== */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl w-full text-center mb-20"
      >
        <h2 className="text-4xl font-bold mb-6 text-white tracking-wide">
          Get <span className="text-gray-400">in Touch</span>
        </h2>

        <p className="text-gray-400 leading-relaxed mb-10">
          Have a question, project idea, or just want to say hi?  
          Let’s collaborate and bring ideas to life.
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 flex flex-col items-center"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full max-w-md px-4 py-3 rounded-xl bg-[#0f0f0f] border border-gray-800 text-white focus:outline-none focus:border-gray-500 transition"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full max-w-md px-4 py-3 rounded-xl bg-[#0f0f0f] border border-gray-800 text-white focus:outline-none focus:border-gray-500 transition"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            className="w-full max-w-md px-4 py-3 rounded-xl bg-[#0f0f0f] border border-gray-800 text-white focus:outline-none focus:border-gray-500 transition h-32 resize-none"
            required
          />

          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#222" }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="px-8 py-3 bg-white text-black font-semibold rounded-xl transition-all"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>

      {/* ===== FOOTER ===== */}
      <footer className="w-full border-t border-gray-800 pt-10 pb-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center gap-8 mb-6">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              <Github size={20} />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              <Linkedin size={20} />
            </a>

            <a
              href="mailto:your@email.com"
              className="text-gray-400 hover:text-white transition"
            >
              <Mail size={20} />
            </a>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} <span className="text-white font-semibold">Your Name</span> — All Rights Reserved.
          </p>
        </motion.div>
      </footer>

      {/* Background subtle glow */}
      <motion.div
        className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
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
