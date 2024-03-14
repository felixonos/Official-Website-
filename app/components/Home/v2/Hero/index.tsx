/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";
import Link from "next/link";

const Hero = () => {
  return (
    <section className={styles.heroWrapper}>
      <div className="container2">
        <div className={styles.heroContentsWrapper}>
          <div className={styles.heroMain}>
            <div className={styles.heroLeft}>
              <h1 className={styles.heroLeftHeading}>
                Nurturing dreams, securing futures
              </h1>
              <p className={styles.heroLeftText}>
                Whether it&apos;s shaping your future aspirations or securing
                your golden years, Penaid is your shelter for a rainy day.
              </p>
              <Link href="#serving" className="penaid-gradient-2">
                Learn More{" "}
                <img
                  src="/assets/icons/arrow-right_white.png"
                  alt="Arrow Right Icon"
                  loading="lazy"
                />
              </Link>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroRightImageContainer}>
                <img src="/assets/images/common/hero-image.png" alt="" />
              </div>
            </div>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <h4 className={styles.heroStatHeader}>₦5B+</h4>
              <p className={styles.heroStatText}>Disbursed Loans</p>
            </div>

            <div className={styles.heroStat}>
              <h4 className={styles.heroStatHeader}>120k+</h4>
              <p className={styles.heroStatText}>Lives Impacted</p>
            </div>

            <div className={styles.heroStat}>
              <h4 className={styles.heroStatHeader}>20,000+</h4>
              <p className={styles.heroStatText}>Approved Loan Applications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
