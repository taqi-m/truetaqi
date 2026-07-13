"use client";

import { useState, useEffect } from "react";
import { LazyMotion, m, useScroll, useMotionValueEvent } from "framer-motion";
import { domAnimation } from "../Motion/features";
import NativeTap from "../Motion/NativeTap";
import styles from "./Nav.module.css";

export default function Nav() {
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState<string>("");

  // Handle bottom of page scroll tracking for Contact section
  useMotionValueEvent(scrollY, "change", (latest) => {
    // Increase threshold to 150px to ensure it activates even on large screens
    const isAtBottom =
      window.innerHeight + latest >=
      document.documentElement.scrollHeight - 150;

    setActiveSection((prev) => {
      if (isAtBottom && prev !== "contact") return "contact";
      if (!isAtBottom && prev === "contact") return "work";
      return prev;
    });
  });

  // Handle active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const isAtBottom =
              window.innerHeight + window.scrollY >=
              document.documentElement.scrollHeight - 150;

            if (isAtBottom) {
              setActiveSection("contact");
            } else if (entry.target.id === "hero") {
              setActiveSection("");
            } else {
              setActiveSection(entry.target.id);
            }
          }
        });
      },
      { rootMargin: "-30% 0px -50% 0px" }, // Triggers when section crosses the middle of the viewport (between 30% and 50% from top)
    );

    // Observe all sections with an id
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const [tapCount, setTapCount] = useState(0);
  const [lastTapTime, setLastTapTime] = useState(0);

  const handleBrandTap = (e: React.MouseEvent) => {
    e.preventDefault(); // Stop the <a> tag from reloading the page
    window.scrollTo({ top: 0, behavior: "smooth" }); // Smooth scroll to top instead

    const now = Date.now();
    if (now - lastTapTime > 400) {
      // If more than 400ms since last tap, reset the counter
      setTapCount(1);
    } else {
      const newCount = tapCount + 1;
      setTapCount(newCount);
      if (newCount === 5) {
        // 5 rapid taps triggers the Easter egg (like Android Developer Mode)
        const a = document.createElement("a");
        a.href = "/muhammad-taqi-resume.pdf";
        a.download = "Muhammad_Taqi_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTapCount(0); // reset
      }
    }
    setLastTapTime(now);
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <m.header
        className={styles.headerWrapper}
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "150%", opacity: 0 },
        }}
        animate="visible"
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        <nav className={styles.navPill} aria-label="Main navigation">
          <NativeTap
            as="a"
            href="/"
            className={styles.brand}
            aria-label="True Taqi Home"
            onClick={handleBrandTap}
          >
            True Taqi
          </NativeTap>

          <div className={styles.divider} aria-hidden="true" />

          <ul className={styles.links} role="list">
            <li>
              <NativeTap
                as="a"
                href="#work"
                className={`${styles.link} ${activeSection === "work" ? styles.active : ""}`}
              >
                Work
              </NativeTap>
            </li>

            <li>
              <NativeTap
                as="a"
                href="#contact"
                className={`${styles.link} ${activeSection === "contact" ? styles.active : ""}`}
              >
                Contact
              </NativeTap>
            </li>
          </ul>
        </nav>
      </m.header>
    </LazyMotion>
  );
}
