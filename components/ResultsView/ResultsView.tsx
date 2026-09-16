import type { MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  useLocaleDetection,
  createTranslator,
  getCategoryForPosition,
} from "@/lib";
import { LOCALE } from "@/enums";
import type { ITarotCardData, ITarotCardPosition } from "@/types";
import styles from "./ResultsView.module.scss";

interface Props {
  cards: ITarotCardData[];
  tripletMeaning?: string;
}

export const ResultsView = ({ cards, tripletMeaning }: Props) => {
  const { locale } = useLocaleDetection();
  const { t } = createTranslator(locale as LOCALE);

  const socialLinks = [
    { name: "LinkedIn", icon: FaLinkedinIn },
    { name: "Facebook", icon: FaFacebookF },
    { name: "X (Twitter)", icon: FaXTwitter },
    { name: "WhatsApp", icon: FaWhatsapp },
  ];

  const ignoreClick = (e: MouseEvent) => {
    e.preventDefault();
  };

  return (
    <motion.div
      className={styles.resultsContainer}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.header}>
        <h1 className={styles.title}>{t("results.title")}</h1>
        <p className={styles.subtitle}>{t("results.subtitle")}</p>
      </div>

      {tripletMeaning && (
        <div className={styles.tripletMeaning}>
          <p>&ldquo;{tripletMeaning}&rdquo;</p>
        </div>
      )}

      <a
        href="#"
        onClick={ignoreClick}
        className={styles.trendsButton}
      >
        {t("results.trends")}
      </a>

      <div className={styles.cardsGrid}>
        {cards.map((card, index) => {
          const categoryKey = getCategoryForPosition(
            index as ITarotCardPosition,
          );

          return (
            <div key={card.id} className={styles.cardResult}>
              <div className={styles.cardWrapper}>
                <Image
                  src={card.image || "/images/cards/card.webp"}
                  alt={card.name}
                  width={400}
                  height={600}
                  className={styles.cardImage}
                />
              </div>

              <div className={styles.meaningContainer}>
                <div className={styles.categoryTitle}>
                  {t(`categories.${categoryKey}`)}
                </div>
                <h3 className={styles.cardName}>{card.name}</h3>
                <p className={styles.cardMeaning}>{card.meaning}</p>
              </div>
            </div>
          );
        })}
      </div>

      <h3 className={styles.shareTitle}>{t("results.share.label")}</h3>
      <div className={styles.socialLinks}>
        {socialLinks.map((social, idx) => (
          <a
            key={idx}
            href="#"
            className={styles.socialIcon}
            onClick={ignoreClick}
            aria-label={`Share on ${social.name}`}
          >
            <social.icon />
          </a>
        ))}
      </div>
    </motion.div>
  );
};
