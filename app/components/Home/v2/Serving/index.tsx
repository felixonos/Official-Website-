/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";

const Serving = () => {
  return (
    <section className={`container2 ${styles.wrapper}`}>
      <div className={styles.contentsWrapper}>
        <h2 className={styles.contentsHeader}>
          Serving the{" "}
          <span className={styles.contentsSubHeader}>underserved,</span>
        </h2>
        <p className={styles.contentsText}>the Penaid way!</p>
      </div>
      <div className={styles.videoWrapper}>
        <div className={styles.videoBox}>
          <img
            className={styles.playVideoBtn}
            src="/assets/icons/Play.png"
            alt="Play Button Icon"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Serving;
