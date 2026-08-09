'use client';

import { useEffect, useRef } from 'react';

export default function StarField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = Math.max(
      document.documentElement.scrollHeight,
      window.innerHeight
    ));

    interface Star {
      x: number;
      y: number;
      r: number;
      a: number;
      s: number;
      dir: number;
    }

    let stars: Star[] = [];

    const initStars = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = Math.max(
        document.documentElement.scrollHeight,
        window.innerHeight
      );
      const count = Math.floor((w * h) / 9000);
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.2 + 0.2,
        a: Math.random(),
        s: Math.random() * 0.015 + 0.003,
        dir: Math.random() > 0.5 ? 1 : -1,
      }));
    };

    initStars();

    let animationFrameId: number;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.a += s.s * s.dir;
        if (s.a <= 0.1 || s.a >= 1) s.dir *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(215, 219, 240, ${s.a.toFixed(2)})`;
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      initStars();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="bg-canvas" id="stars" />;
}
