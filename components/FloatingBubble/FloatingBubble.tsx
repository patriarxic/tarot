"use client";

import { useState, useEffect } from "react";
import styles from "./FloatingBubble.module.scss";

interface IFloatingBubbleProps {
  onOpenGame: () => void;
  messages?: string[];
}

export const FloatingBubble = ({
  onOpenGame,
  messages = [],
}: IFloatingBubbleProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [hasSlideIn, setHasSlideIn] = useState(false);
  const [hasFloatAnimation, setHasFloatAnimation] = useState(false);
  const [showMessageBox, setShowMessageBox] = useState(false);

  const [currentMessage, setCurrentMessage] = useState(0);

  // Random side positioning (left or right) - only calculated on client mount
  const [position, setPosition] = useState({ side: "right", top: "50%" });

  useEffect(() => {
    const isLeft = Math.random() > 0.5;
    const verticalPosition = 30 + Math.random() * 40; // Random between 30% and 70% from top
    setPosition({
      side: isLeft ? "left" : "right",
      top: `${verticalPosition}%`,
    });
  }, []);

  // Slide in animation after 2.5 seconds
  useEffect(() => {
    const slideInTimer = setTimeout(() => {
      setHasSlideIn(true);

      // Add float animation after slide-in completes (0.8s transition duration)
      setTimeout(() => {
        setHasFloatAnimation(true);

        // Show message box after icon has slid in and started floating
        setTimeout(() => {
          setShowMessageBox(true);
        }, 400);
      }, 800);
    }, 2500);

    return () => clearTimeout(slideInTimer);
  }, []);

  // Message rotation (only start after message box is visible)
  useEffect(() => {
    if (!showMessageBox) return;

    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [messages.length, showMessageBox]);

  const handleClick = () => {
    setIsVisible(false);
    onOpenGame();
  };

  if (!isVisible) return null;

  return (
    <div
      className={`${styles.floatingBubble} ${
        position.side === "left" ? styles.left : styles.right
      } ${hasSlideIn ? styles.slideIn : ""} ${
        hasFloatAnimation ? styles.floating : ""
      }`}
      style={{ top: position.top }}
      onClick={handleClick}
    >
      {/* Circle Avatar - slides in first */}
      <div className={styles.mediumAvatar}>
        <div className={styles.avatarCircle}>🔮</div>
        <div className={styles.pulseRing} />
      </div>

      {/* Message Box - appears after icon slides in */}
      {showMessageBox && (
        <div className={styles.messageBox}>
          <p className={styles.message}>{messages[currentMessage]}</p>
        </div>
      )}
    </div>
  );
};
