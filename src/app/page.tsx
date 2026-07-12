import Nav from "@/components/Nav/Nav";
import Hero from "@/components/Hero/Hero";
import Work from "@/components/Work/Work";

import Contact from "@/components/Contact/Contact";
import styles from "./page.module.css";

export default async function Home() {
  return (
    <div className={styles.page}>
      <Nav />
      <main id="main-content">
        <Hero />
        <Work />
        <Contact />
      </main>
    </div>
  );
}
