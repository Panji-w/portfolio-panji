"use client";
import { useEffect, useRef } from "react";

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

    // ==== STAR DATA ====
    const totalStars = 130;
    const stars = Array.from({ length: totalStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.7 + 0.3,
      flickerSpeed: Math.random() * 0.02 + 0.005,
      flickerPhase: Math.random() * Math.PI * 2,
      isFlickerStar: Math.random() > 0.7, // hanya sebagian yang akan berkedip
    }));

    function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number) {
      ctx.save();
      ctx.translate(x, y);
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.shadowBlur = 6;
      ctx.shadowColor = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      // bentuk ✦
      ctx.moveTo(0, -size);
      ctx.lineTo(0, size);
      ctx.moveTo(-size, 0);
      ctx.lineTo(size, 0);
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      // Background gradasi langit
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, "#0a0a2a");
      gradient.addColorStop(1, "#000000");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Gambar bintang
      for (const s of stars) {
        let currentAlpha = s.alpha;

        if (s.isFlickerStar) {
          const flicker = Math.sin(s.flickerPhase);
          currentAlpha = 0.2 + (flicker > 0 ? flicker * 0.8 : 0); // hilang dan muncul acak
          s.flickerPhase += s.flickerSpeed;
        }

        drawStar(ctx, s.x, s.y, s.size, currentAlpha);
      }

      requestAnimationFrame(draw);
    }

    draw();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{
        height: "100vh",
        zIndex: 1,
        mixBlendMode: "screen",
      }}
    />
  );
};

export default HeroStars;
