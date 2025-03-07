"use client";
/* eslint-disable @next/next/no-img-element */
import styles from "./style.module.css";
const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Happy International Women&apos;s Day</h1>
        <p className={styles.description}>
          For All Women and Girls—Rights, Equality, and Empowerment… and Small
          Enjoyment!
        </p>
      </div>

      <div className={styles.image}>
        <img
          src="/assets/images/iwd2025/hero.png"
          alt="International Women Day 2025"
        />
      </div>
    </section>
  );
};

export default Hero;
