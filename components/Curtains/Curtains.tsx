import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./Curtains.module.scss";

export const Curtains = () => {
  const curtainVariants = {
    hidden: {
      opacity: 0,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.8,
        ease: "easeOut" as const,
        delay: 0.2,
      },
    },
  };

  return (
    <>
      <motion.div
        variants={curtainVariants}
        initial="hidden"
        animate="visible"
        className={styles.curtainLeft}
      >
        <Image src="/images/Curtain.webp" alt="" width={1200} height={2000} />
      </motion.div>
      <motion.div
        variants={curtainVariants}
        initial="hidden"
        animate="visible"
        className={styles.curtainRight}
      >
        <Image src="/images/Curtain.webp" alt="" width={1200} height={2000} />
      </motion.div>
    </>
  );
};
