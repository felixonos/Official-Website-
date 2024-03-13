/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";

const Address = () => {
  return (
    <section className={`container2 ${styles.wrapper}`}>
      <h2 className={styles.title}>We are really close to you</h2>

      <div className={styles.address}>
        <div className={styles.addressImg}></div>

        <div className={styles.addressContents}>
          <h3 className={styles.addressContentsTitle}>
            Penaid has dedicated agents present in every state across Nigeria,
            ensuring accessibility and personalized service nationwide.
          </h3>
          <div className={styles.boxGroup}>
            <div
              className={`${styles.addressBox} ${styles.addressBoxGradient}`}
            >
              <p className={styles.addressBoxLeft}>Lagos</p>
              <p className={styles.addressBoxRight}>
                10, Bode Thomas Street, Surulere
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Address;
