"use client";

import Link from "next/link";
import { m, LazyMotion, domAnimation } from "framer-motion";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <LazyMotion features={domAnimation}>
      <main className={styles.container}>
        <m.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className={styles.errorCode}>404</h1>
          <h2 className={styles.title}>Page not found</h2>
          <p className={styles.description}>
            We couldn&apos;t find the page you were looking for. It might have been moved or doesn&apos;t exist.
          </p>
          
          <m.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link href="/" className={styles.homeButton}>
              Return Home
            </Link>
          </m.div>
        </m.div>
      </main>
    </LazyMotion>
  );
}
