"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutMe() {
    const skills = [
        { name: "JavaScript / TypeScript", logo: "/logos/js.png" },
        { name: "React / Next.js", logo: "/logos/react.png" },
        { name: "Three.js / R3F", logo: "/logos/cubes.png" },
        { name: "UI/UX & Motion Design", logo: "/logos/figma.png", size: 26 },
        { name: "Laravel", logo: "/logos/laravel.png" },
        { name: "React Native", logo: "/logos/react.png" },
        { name: "C#", logo: "/logos/cs.png" },
        { name: "Python", logo: "/logos/py.png" },
    ];

    return (
        <section className="relative w-full min-h-screen bg-[#000000] text-gray-200 flex items-center justify-center px-10">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="max-w-5xl w-full"
            >
                <h2 className="text-4xl font-bold mb-6 text-white tracking-wide">
                    About <span className="text-gray-400">Me</span>
                </h2>

                <p className="text-gray-400 leading-relaxed max-w-3xl mb-10">
                    I’m a developer focused on crafting immersive, elegant web and mobile
                    experiences. I enjoy combining precise code with subtle motion,
                    delivering apps and websites that feel intuitive and alive from
                    frontend design to backend logic.
                </p>

                <motion.div
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 1 }}
                >
                    {skills.map((s, i) => (
                        <motion.div
                            key={i}
                            whileHover={{
                                scale: 1.05,
                                backgroundColor: "#111",
                                borderColor: "#333",
                            }}
                            className="p-5 rounded-2xl bg-[#0f0f0f] border border-gray-800 text-center shadow-lg transition-all flex flex-col items-center"
                        >
                            <div className="flex justify-center mb-3">
                                <Image
                                    src={s.logo}
                                    alt={s.name}
                                    width={s.size || 48}   // 👈 kalau ada size pakai itu, kalau tidak pakai 48
                                    height={s.size || 48}
                                    className="opacity-90 grayscale hover:grayscale-0 transition duration-300"
                                />
                            </div>
                            <p className="font-medium text-gray-100 text-sm">{s.name}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>

            {/* Subtle ambient glow */}
            <motion.div
                className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl"
                animate={{
                    x: [0, 100, 0],
                    y: [0, 50, 0],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    repeatType: "mirror",
                }}
            />
        </section>
    );
}
