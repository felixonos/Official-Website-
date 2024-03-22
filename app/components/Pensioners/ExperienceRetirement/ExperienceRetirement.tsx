"use client";
import React from "react";
import styles from "./ExperienceRetirement.module.css";

const ExperienceRetirement = () => {
  return (
    <section className={styles.wrapper}>
      <div className={`container2 ${styles.container}`}>
        <h2 className={styles.title}>No One Loves Pensioners Like We Do</h2>

        <div className={styles.innerBox}>
          <p className={styles.text}>
            No one understands the needs of pensioners quite like us. Our
            commitment to providing financial support to retirees without the
            hassle. With Padi, pensioners find reliable assistance, minimal
            interest rates, and a team dedicated to their well-being. Let us be
            your trusted companion through retirement.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExperienceRetirement;
