"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Work.module.css";
import NativeCardLift from "../Motion/NativeCardLift";
import { PORTFOLIO_DATA } from "../../data/portfolio";
import Image from "next/image";
import { LazyMotion, m, AnimatePresence } from "framer-motion";
import { domAnimation } from "../Motion/features";

export default function Work() {
  const [activeProjectId, setActiveProjectId] = useState<number>(PORTFOLIO_DATA.work.projects[0].id);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Triggers when a project card crosses the middle of the viewport
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveProjectId(Number(entry.target.getAttribute("data-project-id")));
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" } 
    );

    const cards = document.querySelectorAll(`.${styles.cardWrapper}`);
    cards.forEach((card) => observerRef.current?.observe(card));

    return () => observerRef.current?.disconnect();
  }, []);

  const activeProject = PORTFOLIO_DATA.work.projects.find(p => p.id === activeProjectId) || PORTFOLIO_DATA.work.projects[0];

  return (
    <section id="work" className={styles.section} aria-label="Work Projects">
      <div className={styles.container}>
        <LazyMotion features={domAnimation}>
          <div className={styles.splitLayout}>
            
            {/* Left Column: Sticky Media (Desktop Only) */}
            <div className={styles.stickyColumn}>
              <div className={styles.phoneFrame}>
                <div className={styles.phoneScreen}>
                  <AnimatePresence mode="popLayout">
                    <m.div
                      key={activeProject.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        position: 'relative', 
                        backgroundColor: activeProject.imageColor, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}
                    >
                      {activeProject.image ? (
                        <Image 
                          src={activeProject.image}
                          alt={`${activeProject.title} Mockup`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 320px"
                          className={styles.projectImage}
                        />
                      ) : (
                        <span className={styles.placeholderText}>{activeProject.title}</span>
                      )}
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right Column: Scrolling Content */}
            <div className={styles.scrollColumn}>
              {PORTFOLIO_DATA.work.projects.map((project) => (
                <div 
                  key={project.id} 
                  className={`${styles.cardWrapper} ${activeProjectId === project.id ? styles.activeCard : styles.inactiveCard}`}
                  data-project-id={project.id}
                >
                  <NativeCardLift 
                    className={styles.card} 
                    onClick={(e) => {
                      setActiveProjectId(project.id);
                      e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                  >
                    {/* Mobile Image (Hidden on Desktop) */}
                    <div 
                      className={styles.mobileImage}
                      style={{ backgroundColor: project.imageColor }}
                    >
                      {project.image ? (
                        <Image 
                          src={project.image}
                          alt={`${project.title} Mockup`}
                          fill
                          sizes="(max-width: 768px) 100vw, 400px"
                          className={styles.projectImage}
                        />
                      ) : (
                        <span className={styles.placeholderText}>{project.title} Mockup</span>
                      )}
                    </div>

                    <div className={styles.platformTag}>{project.platform}</div>
                    <h3 className={styles.cardTitle}>{project.title}</h3>
                    <p className={styles.cardDescription}>{project.description}</p>
                    <div className={styles.tagsRow}>
                      {project.tags.map((tag) => (
                        <span key={tag} className={styles.techTag}>{tag}</span>
                      ))}
                    </div>
                    
                    {project.link && (
                      <a 
                        href={project.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.link.label} ↗
                      </a>
                    )}
                  </NativeCardLift>
                </div>
              ))}
            </div>

          </div>
        </LazyMotion>
      </div>
    </section>
  );
}
