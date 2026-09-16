"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import styles from "./CompletionAnimation.module.scss";

export const CompletionAnimation = () => {
  const particles = useMemo(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const particleCount = isMobile ? 20 : 50;

    return Array.from({ length: particleCount }, (_, i) => {
      const angle = (i / particleCount) * Math.PI * 2;
      const distance =
        (isMobile ? 150 : 300) + Math.random() * (isMobile ? 100 : 200);
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      const delay = Math.random() * 0.3;
      const duration = 1.0 + Math.random() * 0.8;
      const size = (isMobile ? 6 : 10) + Math.random() * 8;

      return { x, y, delay, duration, size, id: i };
    });
  }, []);

  return (
    <div className={styles.completionAnimation}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={styles.particle}
          style={{
            width: particle.size,
            height: particle.size,
          }}
          initial={{
            x: 0,
            y: 0,
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: particle.x,
            y: particle.y,
            scale: [0, 1.2, 0],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: "easeOut",
          }}
        />
      ))}

      <motion.div
        className={styles.centralGlow}
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: [0, 2, 3.5],
          opacity: [0, 0.8, 0],
        }}
        transition={{
          duration: 2,
          ease: "easeOut",
        }}
      />
    </div>
  );
};
