"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const HeroStars = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // ==== LIBRA CONSTELLATION ====
    const libraConstellation = [
      { x: width / 2 - 80, y: height / 2 - 40 },
      { x: width / 2, y: height / 2 - 60 },
      { x: width / 2 + 80, y: height / 2 - 20 },
      { x: width / 2 + 40, y: height / 2 + 40 },
      { x: width / 2 - 40, y: height / 2 + 60 },
    ];

    const libraConnections: [number, number][] = [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ];

    const libraCenter = {
      x: width / 2,
      y: height / 2,
    };

    // ==== RANDOM STARS ====
    const totalStars = 130;
    const avoidRadius = 180;

    const stars = Array.from({ length: totalStars }, () => {
      let x, y, distance;
      do {
        x = Math.random() * width;
        y = Math.random() * height;
        distance = Math.hypot(x - libraCenter.x, y - libraCenter.y);
      } while (distance < avoidRadius);

      return {
        x,
        y,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.7 + 0.3,
        flickerSpeed: Math.random() * 0.02 + 0.005,
        flickerPhase: Math.random() * Math.PI * 2,
        isFlickerStar: Math.random() > 0.7,
      };
    });

    // ==== DRAW STAR ✦ ====
    function drawStar(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      alpha: number,
      color?: string
    ) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = color || `rgba(255, 255, 255, ${alpha})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = color || `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.stroke();
      ctx.restore();
    }

    // ==== DRAW FRAME ====
    function draw() {
      // Background gradient (night sky)
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#0a0a2a");
      gradient.addColorStop(1, "#000000");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Random stars ✦
      for (const s of stars) {
        let currentAlpha = s.alpha;
        if (s.isFlickerStar) {
          const flicker = Math.sin(s.flickerPhase);
          currentAlpha = 0.2 + (flicker > 0 ? flicker * 0.8 : 0);
          s.flickerPhase += s.flickerSpeed;
        }
        drawStar(ctx, s.x, s.y, s.size, currentAlpha);
      }

      // Libra constellation lines
      ctx.strokeStyle = "rgba(150,200,255,0.4)";
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (const [a, b] of libraConnections) {
        const s1 = libraConstellation[a];
        const s2 = libraConstellation[b];
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s2.x, s2.y);
      }
      ctx.stroke();

      // Libra stars ✦
      for (const s of libraConstellation) {
        drawStar(ctx, s.x, s.y, 2.5, 1, "rgba(180,220,255,0.9)");
      }

      requestAnimationFrame(draw);
    }

    draw();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* === Canvas layer === */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{
          height: "100vh",
          zIndex: 1,
          mixBlendMode: "screen",
        }}
      />

      {/* === Text layer === */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
        <motion.h1
          className="text-4xl md:text-6xl font-light text-transparent bg-clip-text bg-gradient-to-b from-blue-100 to-blue-400 drop-shadow-[0_0_15px_rgba(180,220,255,0.4)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.5 }}
        >
          Hi, I’m Panji.
        </motion.h1>

        <motion.p
          className="mt-4 text-lg md:text-2xl text-blue-100/80 font-thin"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: 1.8,
            duration: 2.5,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          I build digital worlds where code meets emotion.
        </motion.p>
      </div>
    </div>
  );
};

export default HeroStars;
