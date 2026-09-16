import { useState, useEffect } from "react";
import styles from "./GameHeader.module.scss";

interface Props {
  phrases: string[];
  staticPhrase?: string;
}

export const GameHeader = ({ phrases, staticPhrase }: Props) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!phrases?.length || staticPhrase) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % phrases.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [phrases, staticPhrase]);

  if (!phrases?.length && !staticPhrase) return null;

  if (staticPhrase) {
    return (
      <div className={styles.fortuneHeader}>
        <h1 className={`${styles.phrase} ${styles.staticPhrase}`}>
          {staticPhrase}
        </h1>
      </div>
    );
  }

  return (
    <div className={styles.fortuneHeader}>
      <h1 className={styles.phrase} key={index}>
        {phrases[index]}
      </h1>
    </div>
  );
};
