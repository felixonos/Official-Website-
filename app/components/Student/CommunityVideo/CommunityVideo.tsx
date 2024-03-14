"use-client";
import React from "react";
import styles from "./CommunityVideo.module.css";

const CommunityVideo = () => {
  return (
    <>
      <section className={`container2 ${styles.wrapper}`}>
        <div className={styles.contentsWrapper}>
          <h2 className={styles.contentsHeader}>
            Committed to the Community!
            {/* <span className={styles.contentsSubHeader}></span> */}
          </h2>
        </div>

        <div className={styles.videoWrapper}>
          <div className={styles.videoBox}>
            <img
              className={styles.playVideoBtn}
              src="/assets/icons/Play.png"
              alt="Play Button Icon"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default CommunityVideo;
