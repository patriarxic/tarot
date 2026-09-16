"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import styles from "./DrawSection.module.scss";

interface IDrawSectionProps {
  onDraw: () => void;
  isDrawing: boolean;
  drawText: string;
  drawingText: string;
}

export const DrawSection = ({
  onDraw,
  isDrawing,
  drawText,
  drawingText,
}: IDrawSectionProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [hasSpread, setHasSpread] = useState(false);

  // Trigger spread animation after container slides in
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasSpread(true);
    }, 900); // Wait for container animation (300ms delay + 600ms duration)
    return () => clearTimeout(timer);
  }, []);

  // Container animation - fade in and slide up
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        delay: 0.3,
      },
    },
  };

  // Deck container variants
  const deckVariants = {
    initial: {},
    hover: {},
  };

  // Individual card variants
  const getCardVariants = (index: number) => {
    const baseX = (index - 2) * -0.25;
    const baseY = (index - 2) * -0.25;
    const baseRotate = (index - 2) * 3;

    const hoverX = [0, -0.75, -0.5, -0.25, 0, 0.25][index];
    const hoverY = [0, -0.5, -0.375, -0.25, -0.125, 0][index];
    const hoverRotate = [0, -9, -4.5, 0, 4.5, 9][index];

    return {
      stacked: {
        opacity: 1,
        x: 0,
        y: 0,
        rotate: 0,
      },
      spread: {
        opacity: 1,
        x: baseX * 16, // Convert rem to px (assuming 16px base)
        y: baseY * 16,
        rotate: baseRotate,
        transition: {
          duration: 0.8,
          ease: [0.34, 1.56, 0.64, 1] as const,
          delay: index * 0.05, // Stagger the spread
        },
      },
      hover: {
        opacity: 1,
        x: hoverX * 16,
        y: hoverY * 16,
        rotate: hoverRotate,
        transition: {
          duration: 0.5,
          ease: [0.34, 1.56, 0.64, 1] as const,
        },
      },
    };
  };

  // Button variants
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
        delay: 0.5,
      },
    },
    hover: {
      opacity: 1,
      y: -4,
      transition: {
        duration: 0.3,
      },
    },
  };

  // Determine card animation state
  const getCardAnimateState = () => {
    if (isHovered && !isDrawing) return "hover";
    if (hasSpread) return "spread";
    return "stacked";
  };

  return (
    <div className={styles.drawSectionWrapper}>
      <motion.div
        className={styles.drawSection}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        onMouseEnter={() => !isDrawing && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Deck visual - now clickable */}
        <motion.div
          className={`${styles.deck} ${isDrawing ? styles.disabled : ""}`}
          variants={deckVariants}
          initial="initial"
          animate={isHovered && !isDrawing ? "hover" : "spread"}
          onClick={!isDrawing ? onDraw : undefined}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (!isDrawing && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onDraw();
            }
          }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className={styles.deckCard}
              variants={getCardVariants(i)}
              initial="stacked"
              animate={getCardAnimateState()}
              style={{
                zIndex: 5 - i,
              }}
            >
              <div className={styles.cardInner}>
                <Image
                  src="/images/card-backs/solution.webp"
                  alt="Card back"
                  width={200}
                  height={300}
                  className={styles.deckImage}
                  priority
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Draw button */}
        <motion.button
          onClick={onDraw}
          disabled={isDrawing}
          className={`${styles.drawButton} ${isDrawing ? styles.disabled : ""}`}
          variants={buttonVariants}
          initial="hidden"
          animate={isHovered && !isDrawing ? "hover" : "visible"}
        >
          {isDrawing ? drawingText : drawText}
        </motion.button>
      </motion.div>
    </div>
  );
};
