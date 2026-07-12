import React from "react";
import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={styles.page}>
      
      {/* Hero Skeleton */}
      <section className={styles.container}>
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <div className={`${styles.shimmer} ${styles.heroEyebrow}`} />
            <div className={`${styles.shimmer} ${styles.heroHeadline}`} />
            <div className={`${styles.shimmer} ${styles.heroHeadlineShort}`} />
            
            <div className={`${styles.shimmer} ${styles.heroSub}`} />
            <div className={`${styles.shimmer} ${styles.heroSubShort}`} />
            
            <div className={styles.heroCtas}>
              <div className={`${styles.shimmer} ${styles.ctaPrimary}`} />
              <div className={`${styles.shimmer} ${styles.ctaSecondary}`} />
            </div>
          </div>
          <div className={`${styles.shimmer} ${styles.heroVisual}`} />
        </div>
      </section>

      {/* Work Skeleton */}
      <section className={styles.container}>
        <div className={`${styles.shimmer} ${styles.workHeading}`} />
        <div className={styles.workGrid}>
          <div className={`${styles.shimmer} ${styles.workCard}`} />
          <div className={`${styles.shimmer} ${styles.workCard}`} />
          <div className={`${styles.shimmer} ${styles.workCard}`} />
          <div className={`${styles.shimmer} ${styles.workCard}`} />
        </div>
      </section>
      
    </div>
  );
}
