/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";
import Link from "next/link";

const Certifi = () => {
  const certifiLink = "/students";
  return (
    <section className={`container2 ${styles.wrapper}`}>
      <div className={styles.contentsWrapper}>
        <div className={styles.contentsHeaderWrapper}>
          <span className={`chip orange ${styles.chip}`}>CERTIFI</span>
          <h3 className={styles.contentsHeaderText}>
            <span className={styles.contentsHeaderTextSub}>Certifi,</span>{" "}
            let&apos;s build your future.
          </h3>
          <div className="strip"></div>
        </div>
        <p className={styles.contentsText}>
          Unlock your academic journey with &apos;Certifi.&apos; Whether
          you&apos;re pursuing a bachelor&apos;s degree, postgraduate studies,
          or an MBA, Penaid offers tailored financial support to make your
          dreams a reality. Shape your future with Penpay&apos;s student loans.
        </p>
        <Link href={certifiLink} className="penaid-gradient-2">
          Soar with Certifi{" "}
          <img
            src="/assets/icons/arrow-right_white.png"
            alt="Arrow Right Icon"
            loading="lazy"
          />
        </Link>
      </div>
      <div className={styles.imageWrapper}>
        <img
          className={styles.image}
          src="/assets/images/common/certifi_img.png"
          alt="PADI"
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default Certifi;
