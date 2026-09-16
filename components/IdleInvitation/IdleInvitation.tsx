"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./IdleInvitation.module.scss";

interface IIdleInvitationProps {
  onBegin: () => void;
  messages?: string[];
  beginText: string;
}

const CARD_COUNT = 5;

export const IdleInvitation = ({
  onBegin,
  messages = [],
  beginText,
}: IIdleInvitationProps) => {
  const [currentMessage, setCurrentMessage] = useState(0);
  const [hasSpread, setHasSpread] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHasSpread(true), 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (messages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [messages.length]);

  const getCardStyle = (index: number) => {
    const offset = index - Math.floor(CARD_COUNT / 2);
    const rotate = offset * 8;
    const x = offset * 18;
    const y = Math.abs(offset) * 4;

    return {
      stacked: { x: 0, y: 0, rotate: 0 },
      spread: {
        x,
        y,
        rotate,
        transition: {
          duration: 0.7,
          ease: [0.34, 1.56, 0.64, 1] as const,
          delay: index * 0.04,
        },
      },
    };
  };

  return (
    <motion.div
      className={styles.idleInvitation}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className={styles.cardFan} aria-hidden="true">
        {[...Array(CARD_COUNT)].map((_, i) => (
          <motion.div
            key={i}
            className={styles.fanCard}
            variants={getCardStyle(i)}
            initial="stacked"
            animate={hasSpread ? "spread" : "stacked"}
            style={{ zIndex: CARD_COUNT - Math.abs(i - 2) }}
          >
            <Image
              src="/images/card-backs/solution.webp"
              alt=""
              width={120}
              height={180}
              className={styles.cardImage}
              priority
            />
          </motion.div>
        ))}
      </div>

      {messages.length > 0 && (
        <div className={styles.messageArea}>
          <AnimatePresence mode="wait">
            <motion.p
              key={currentMessage}
              className={styles.message}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35 }}
            >
              {messages[currentMessage]}
            </motion.p>
          </AnimatePresence>
        </div>
      )}

      <button
        type="button"
        className={styles.beginButton}
        onClick={onBegin}
      >
        {beginText}
      </button>
    </motion.div>
  );
};
