"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

const HeroRain: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const raindrops = Array.from({ length: 60 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      length: 8 + Math.random() * 10,
      speed: 1.5 + Math.random() * 2,
      drift: (Math.random() - 0.5) * 0.3,
      opacity: 0.15 + Math.random() * 0.3,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "rgba(10, 15, 30, 1)");
      gradient.addColorStop(1, "rgba(25, 35, 50, 1)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw raindrops
      ctx.strokeStyle = "rgba(180, 200, 255, 0.4)";
      ctx.lineWidth = 0.8;
      raindrops.forEach((drop) => {
        ctx.globalAlpha = drop.opacity;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.drift, drop.y + drop.length);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x += drop.drift;
        if (drop.y > height) {
          drop.y = -20;
          drop.x = Math.random() * width;
        }
      });

      // Draw ripples (multi-ring effect)
      ctx.globalAlpha = 1;
      ripples.forEach((r) => {
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.r + i * 5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(180, 220, 255, ${r.alpha - i * 0.2})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      });

      // Animate ripple expansion
      setRipples((prev) =>
        prev
          .map((r) => ({
            ...r,
            r: r.r + 0.7,
            alpha: r.alpha - 0.008,
          }))
          .filter((r) => r.alpha > 0)
      );

      requestAnimationFrame(draw);
    };

    draw();
    return () => window.removeEventListener("resize", handleResize);
  }, [ripples]);

  const handleClick = (e: React.MouseEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev, { x, y, r: 0, alpha: 0.8 }]);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-black text-center">
      <canvas
        ref={canvasRef}
        onClick={handleClick}
        className="absolute top-0 left-0 w-full h-full"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 1 }}
        className="z-10 text-white select-none"
      >
        <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">
          Whisper of Rain
        </h1>
        <p className="text-lg opacity-80">
          Calm your mind. Watch the rain ripple through silence.
        </p>
      </motion.div>

      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-black/70 to-transparent" />
    </section>
  );
};

export default HeroRain;
