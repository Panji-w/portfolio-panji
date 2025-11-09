"use client";

import { useEffect, useRef } from "react";

const GoldenRatio = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Warna gradient glowing
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#38bdf8");
    gradient.addColorStop(1, "#a78bfa");

    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#a78bfa";

    let progress = 0;
    const duration = 2000; // waktu animasi (ms)
    const phi = 1.618;
    const maxBoxes = 8;

    const drawGoldenRatio = (p: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.translate(width * 0.7, height * 0.75); // posisi kanan bawah
      ctx.scale(1, 1);
      ctx.beginPath();

      let size = 200;
      let x = 0;
      let y = 0;
      let angle = 0;

      for (let i = 0; i < maxBoxes; i++) {
        // Batas animasi progres
        if (i / maxBoxes > p) break;

        ctx.rect(x, y - size, size, size);

        // Spiral arc
        ctx.beginPath();
        ctx.arc(x + size, y - size, size, (Math.PI / 2) * 1, (Math.PI / 2) * 2);
        ctx.stroke();

        // Update posisi untuk kotak berikut
        const newSize = size / phi;
        x += size - newSize;
        y -= newSize;
        size = newSize;
        angle += Math.PI / 2;
      }

      ctx.stroke();
      ctx.restore();
    };

    const start = performance.now();
    const animate = (t: number) => {
      progress = Math.min((t - start) / duration, 1);
      drawGoldenRatio(progress);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
    />
  );
};

export default GoldenRatio;
