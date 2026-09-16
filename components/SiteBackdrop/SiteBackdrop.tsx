"use client";

import { useState } from "react";
import styles from "./SiteBackdrop.module.scss";

export const SiteBackdrop = () => {
  const [isReady, setIsReady] = useState(false);

  return (
    <div className={styles.siteBackdrop} aria-hidden="true" inert>
      <iframe
        className={`${styles.frame} ${isReady ? styles.ready : ""}`}
        src="/site-preview"
        title=""
        tabIndex={-1}
        loading="eager"
        referrerPolicy="no-referrer"
        sandbox=""
        onLoad={() => setIsReady(true)}
      />
    </div>
  );
};
