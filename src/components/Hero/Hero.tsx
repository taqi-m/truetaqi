import styles from "./Hero.module.css";
import NativeTap from "../Motion/NativeTap";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import React from "react";
import CountUp from "../Motion/CountUp";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.container}>
        
        {/* Left Column: Text */}
        <div className={styles.textColumn}>
          <h2 className={styles.name}>{PORTFOLIO_DATA.hero.name}</h2>
          <p className={styles.eyebrow} aria-label="Role">
            {PORTFOLIO_DATA.hero.eyebrow}
          </p>
          <h1 id="hero-heading" className={styles.headline}>
            {PORTFOLIO_DATA.hero.headline}
          </h1>
          <p className={styles.sub}>
            {PORTFOLIO_DATA.hero.sub}
          </p>
          <div className={styles.statsRow}>
            {PORTFOLIO_DATA.about.stats.map((stat, idx) => {
              const match = stat.number.match(/^(\d+)(.*)$/);
              const endValue = match ? parseInt(match[1], 10) : 0;
              const suffix = match ? match[2] : "";

              return (
                <React.Fragment key={idx}>
                  <div className={styles.statItem}>
                    <span className={styles.statLabel}>{stat.label}</span>
                    <span className={styles.statNumber}>
                      <CountUp endValue={endValue} suffix={suffix} />
                    </span>
                  </div>
                  {idx < PORTFOLIO_DATA.about.stats.length - 1 && (
                    <div className={styles.statDivider} aria-hidden="true" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className={styles.actions}>
            <NativeTap as="a" href="#work" className={styles.ctaPrimary}>
              See my work
            </NativeTap>
            <NativeTap as="a" href="#contact" className={styles.ctaSecondary}>
              Get in touch
            </NativeTap>
          </div>
        </div>

        {/* Right Column: Phone Mockup */}
        <div className={styles.mockupColumn}>
          <div className={styles.phoneFrame}>
            <div className={styles.phoneScreen}>
              <div className={styles.placeholderApp}>
                <div className={styles.placeholderIcon} />
                <span className={styles.placeholderText}>App UI Mockup</span>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}
