/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useRef } from "react";
import styles from "./styles.module.css";

const Serving = () => {
  // const frameRef = useRef<HTMLIFrameElement | null>(null);

  // const playVideo = () => {
  //   frameRef?.current?.click();
  // };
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
          <div className={styles.videoBoxInner}>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube-nocookie.com/embed/9YIFYV0EjMw?si=JFp_E2C6MiSJDkBU&amp;controls=0"
              title="THE UNUSUAL - The Penaid Story"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen={true}
            ></iframe>
          </div>

          {/* <img
            className={styles.playVideoBtn}
            src="/assets/icons/Play.png"
            alt="Play Button Icon"
            loading="lazy"
          /> */}
        </div>
      </div>
    </section>
  );
};

export default Serving;
