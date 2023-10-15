import React from "react";
import Image from "next/image";
import styles from "./OurVision.module.css";
import wave from "../../../../public/assets/images/aboutus/aboutusImg8.svg";

function OurVision() {
  return (
    <div className={styles.ourVisionSection}>
      <div className={styles.ourVisionTxtPart}>
        <span className={styles.txtPart}>
          We are building a platform that makes it easy for pensioners and
          academicians to find affordable loans.
        </span>
      </div>
      <div className={styles.ourVissionSecondPart}>
        <div className={styles.contents}>
          <Image src={wave} alt="" />
        </div>
      </div>
    </div>
  );
}

export default OurVision;
