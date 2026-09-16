"use client";

import { useEffect, useRef } from "react";
import styles from "./GlowingParticles.module.scss";

export const GlowingParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    const cache = new Map<string, HTMLCanvasElement>();
    const colors = [
      "147, 51, 234",
      "168, 85, 247",
      "244, 114, 182",
      "216, 180, 254",
    ];

    const getCachedParticle = (color: string) => {
      if (cache.has(color)) return cache.get(color)!;

      const cacheCanvas = document.createElement("canvas");
      const cacheSize = 30;
      cacheCanvas.width = cacheSize;
      cacheCanvas.height = cacheSize;
      const cacheCtx = cacheCanvas.getContext("2d");

      if (cacheCtx) {
        const center = cacheSize / 2;
        const gradient = cacheCtx.createRadialGradient(
          center,
          center,
          0,
          center,
          center,
          center,
        );
        gradient.addColorStop(0, `rgba(${color}, 1)`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);

        cacheCtx.fillStyle = gradient;
        cacheCtx.beginPath();
        cacheCtx.arc(center, center, center, 0, Math.PI * 2);
        cacheCtx.fill();
      }

      cache.set(color, cacheCanvas);
      return cacheCanvas;
    };

    colors.forEach(getCachedParticle);

    const updateSize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = 160;
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    class Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      color: string;
      cachedCanvas: HTMLCanvasElement;

      constructor() {
        if (!canvas) {
          this.x = 0;
          this.y = 0;
          this.size = 0;
          this.speedY = 0;
          this.speedX = 0;
          this.opacity = 0;
          this.color = colors[0];
          this.cachedCanvas = getCachedParticle(this.color);
          return;
        }

        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 50;
        this.size = Math.random() * 0.6 + 0.2;
        this.speedY = Math.random() * 0.3 + 0.1;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random() * 0.4 + 0.05;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.cachedCanvas = getCachedParticle(this.color);
      }

      update() {
        if (!canvas) return;

        this.y -= this.speedY;
        this.x += this.speedX;

        const fadePoint = canvas.height * 0.3;
        if (this.y < fadePoint) {
          this.opacity *= 0.98;
        }

        if (this.y < -10 || this.opacity < 0.01) {
          this.y = canvas.height + Math.random() * 50;
          this.x = Math.random() * canvas.width;
          this.opacity = Math.random() * 0.7 + 0.3;
        }

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
      }

      draw() {
        if (!ctx) return;

        const drawSize = this.size * 6;
        ctx.globalAlpha = this.opacity;
        ctx.drawImage(
          this.cachedCanvas,
          this.x - drawSize / 2,
          this.y - drawSize / 2,
          drawSize,
          drawSize,
        );
        ctx.globalAlpha = 1.0;
      }
    }

    const particleCount = isMobile ? 80 : 200;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let animationId: number;
    const animate = () => {
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", updateSize);
      cancelAnimationFrame(animationId);
      cache.clear();
    };
  }, []);

  return (
    <div className={styles.glowingParticles}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.gradientOverlay} />
    </div>
  );
};

export default GlowingParticles;
