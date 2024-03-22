/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";
import Link from "next/link";

const Padi = () => {
  const padiLink = "/pensioners";
  return (
    <section className={`container2 ${styles.wrapper}`}>
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src="/assets/images/common/padi_img2.png"
          alt="PADI"
          loading="lazy"
        />
      </div>
      <div className={styles.contentsWrapper}>
        <div className={styles.contentsHeaderWrapper}>
          <span className={`chip green ${styles.chip}`}>PADI</span>
          <h3 className={styles.contentsHeaderText}>
            <span className={styles.contentsHeaderTextSub}>Padi,</span> your
            friend for life.
          </h3>
          <div className="strip"></div>
        </div>
        <p className={styles.contentsText}>
          Are you a pensioner seeking financial peace of mind? &apos;Padi&apos;
          is your exclusive portal to secure your retirement. Discover our
          pension loans designed to provide you with the financial comfort you
          deserve. Let &apos;Padi&apos; be your partner in this new phase of
          life, ensuring your golden years are truly golden.
        </p>
        <Link href={padiLink} className="penaid-gradient-2">
          Relax with Padi{" "}
          <img
            src="/assets/icons/arrow-right_white.png"
            alt="Arrow Right Icon"
            loading="lazy"
          />
        </Link>
      </div>
    </section>
  );
};

export default Padi;
