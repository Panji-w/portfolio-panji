"use client";
import { useEffect, useRef } from "react";

export default function HeroLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const lineCount = 60;
    const lines: { x1:number, y1:number, x2:number, y2:number, alpha:number }[] = [];

    for (let i=0; i<lineCount; i++) {
      const x1 = Math.random()*width;
      const y1 = Math.random()*height*0.5;
      const x2 = x1 + (Math.random()*200 -100);
      const y2 = y1 + (Math.random()*150 + 50);
      lines.push({ x1, y1, x2, y2, alpha:0 });
    }

    const duration = 2000;
    const start = performance.now();

    function draw(time: number) {
      const t = (time - start)/duration;
      ctx.clearRect(0,0,width,height);

      ctx.strokeStyle = "rgba(56,189,248,0.8)";
      ctx.lineWidth = 1;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(56,189,248,0.3)";

      lines.forEach((line, idx) => {
        const progress = Math.min(Math.max((t - idx*(0.015)), 0)/0.5, 1);
        if (progress <= 0) return;
        ctx.globalAlpha = progress;

        ctx.beginPath();
        ctx.moveTo(line.x1, line.y1);
        ctx.lineTo(line.x2, line.y2);
        ctx.stroke();
      });

      ctx.globalAlpha = 1;

      if (t < 1) {
        requestAnimationFrame(draw);
      }
    }

    requestAnimationFrame(draw);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex:0, mixBlendMode:"screen" }}
    />
  );
}
