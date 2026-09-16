import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ITarotCardData, ITarotCardPosition } from "@/types";
import {
  type GamePhase,
  getBackCoverImage,
  getCategoryForPosition,
  useLocaleDetection,
  createTranslator,
} from "@/lib";
import { LOCALE } from "@/enums";
import styles from "./TarotCard.module.scss";

interface Props {
  card: ITarotCardData;
  index: number;
  gamePhase: GamePhase;
}

export const TarotCard = ({ card, index, gamePhase }: Props) => {
  const { locale } = useLocaleDetection();
  const { t } = createTranslator(locale as LOCALE);

  const [isFlipped, setIsFlipped] = useState(false);
  const [isCurrentlyFlipping, setIsCurrentlyFlipping] = useState(false);
  const [triggerRipple, setTriggerRipple] = useState(false);

  const backCoverImage = getBackCoverImage(index as ITarotCardPosition);
  const categoryKey = getCategoryForPosition(index as ITarotCardPosition);
  const categoryLabel = t(`categories.${categoryKey}`);

  const shouldStartFlipping = gamePhase === "flipping";

  // Dealing animation variants
  const dealingVariants = {
    hidden: {
      opacity: 0,
      y: 100,
      scale: 0.8,
      rotateY: -15,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateY: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
        delay: index * 0.3,
      },
    },
  };

  // Card inner (flip container) variants
  const flipVariants = {
    initial: {
      rotateY: 0,
      scale: 1,
    },
    flipping: {
      rotateY: 180,
      scale: [1, 1.1, 1],
      transition: {
        duration: 1,
        ease: [0.34, 1.56, 0.64, 1] as const,
        scale: {
          times: [0, 0.5, 1],
          duration: 1,
        },
      },
    },
  };

  // Trigger ripple effect when entering interactive phase
  useEffect(() => {
    if (gamePhase === "interactive" && isFlipped) {
      // Stagger the ripple based on card index
      const rippleDelay = index * 100;
      const timer = setTimeout(() => {
        setTriggerRipple(true);
        // Reset after animation
        setTimeout(() => setTriggerRipple(false), 600);
      }, rippleDelay);

      return () => clearTimeout(timer);
    }
  }, [gamePhase, isFlipped, index]);

  // Flip animation trigger
  useEffect(() => {
    if (shouldStartFlipping && !isFlipped) {
      const flipDelay = index * 1000;

      const timer = setTimeout(() => {
        setIsCurrentlyFlipping(true);
        setIsFlipped(true);

        setTimeout(() => setIsCurrentlyFlipping(false), 1000);
      }, flipDelay);

      return () => clearTimeout(timer);
    }
  }, [shouldStartFlipping, index, isFlipped]);

  return (
    <motion.div
      className={styles.cardWrapper}
      variants={dealingVariants}
      initial="hidden"
      animate={
        triggerRipple
          ? {
              scale: [1, 1.08, 0.98, 1.02, 1],
              rotate: [0, -2, 2, -1, 0],
              y: [0, -8, 0],
            }
          : gamePhase === "dealing"
          ? "visible"
          : "visible"
      }
      transition={
        triggerRipple
          ? {
              duration: 0.6,
              ease: "easeOut",
            }
          : undefined
      }
      whileHover={
        gamePhase === "interactive"
          ? {
              scale: 1.05,
            }
          : undefined
      }
    >
      {categoryLabel && (
        <div className={styles.categoryLabel}>
          <p className={styles.categoryText}>{categoryLabel}</p>
        </div>
      )}

      <div className={styles.cardContainer}>
        <motion.div
          className={`${styles.cardInner} ${isFlipped ? styles.flipped : ""} ${
            isCurrentlyFlipping ? styles.flipping : ""
          }`}
          variants={flipVariants}
          initial="initial"
          animate={isFlipped ? "flipping" : "initial"}
        >
          <div className={styles.cardBack}>
            <Image
              src={backCoverImage}
              alt="Card back"
              width={800}
              height={1200}
              className={styles.backImage}
            />
          </div>

          <div className={styles.cardFront}>
            <Image
              src={card.image || "/images/cards/card.webp"}
              alt={card.name}
              width={800}
              height={1200}
              className={styles.frontImage}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
