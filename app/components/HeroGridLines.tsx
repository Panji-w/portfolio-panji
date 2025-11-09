"use client";

import React, { useRef, useEffect } from "react";

const HeroGridLines: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const gridCountX = 20;
    const gridCountY = 12;
    const duration = 1500;
    const startTime = performance.now();

    function draw(time: number) {
      const { width, height } = canvas;
      const t = Math.min((time - startTime) / duration, 1);

      ctx.clearRect(0, 0, width, height);

      // garis grid
      ctx.strokeStyle = `rgba(255,255,255,${0.1 * t})`;
      ctx.lineWidth = 0.5;

      for (let i = 0; i <= gridCountX; i++) {
        const x = (i / gridCountX) * width;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let j = 0; j <= gridCountY; j++) {
        const y = (j / gridCountY) * height;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // titik / lingkaran accent
      const circlePositions = [
        { x: width * 0.05, y: height * 0.1 },
        { x: width * 0.9, y: height * 0.2 },
        { x: width * 0.3, y: height * 0.8 },
      ];
      ctx.fillStyle = `rgba(56,189,248,${0.6 * t})`; // biru
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(56,189,248,0.4)";
      circlePositions.forEach(pos => {
        const radius = 6 * t;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      if (t < 1) {
        requestAnimationFrame(draw);
      }
    }

    requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ mixBlendMode: "screen", zIndex: 0, opacity: 0.9 }}
    />
  );
};

export default HeroGridLines;
