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
                <span className={styles.style}> Style,</span>{" "}
                <span className={styles.clean}>Comfort </span>{" "}
                <span className={styles.spaces}>& </span>
                <span className={styles.comfort}>Clean</span>
                <span className={styles.spaces}>
                  {" "}
                  Spaces. We&apos;ve Got You{" "}
                </span>
                <span className={styles.brown}>Covered!</span>
              </h1>
              <p className={styles.heroLeftText}>
                From sleek tinted glasses for your ride to professional
                landscaping and grass clearing services, we deliver quality,
                convenience, and care to your lifestyle.
              </p>
              <Link href="/contact" className="penaid-gradient-2">
                Book A service{" "}
                <img
                  src="/assets/icons/arrow-right_white.png"
                  alt="Arrow Right Icon"
                  loading="lazy"
                  className={styles.imageRight}
                />
              </Link>
            </div>
            <div className={styles.heroRight}>
              <div className={styles.heroRightImageContainer}>
                <img src="/assets/images/car-grass.png" alt="" />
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
