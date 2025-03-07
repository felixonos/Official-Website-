"use client";
/* eslint-disable @next/next/no-img-element */
import styles from "./style.module.css";

const images = [
  "37fbb45d322f6e2b5ecc35710b1dd745.jpg",
  "dc9971c080b8f062861ace5a4a04b91e.jpg",
  "5ac96bcd7fb1ce4e5b4a0591e8e17fc2.jpg",
  "e36369d145c409d034fd4aa5b2a30b8e.jpg",
  "43bcc5e8746be9366fc4bec3184a64b4.jpg",
  "eaee36f57dde60da0d5332ef66eab52f.jpg",
];

const MessageFooter = () => {
  return (
    <section className={styles.container}>
      <p>
        To every woman at Penaid - you&apos;re the backbone, the vibe, and the
        wahala we can&apos;t do without. May your shakara remain untouchable,
        and your data never finish. Keep shining!
      </p>

      <div className={styles.images}>
        {images.map((image, index) => (
          <img
            key={index}
            src={`/assets/images/iwd2025/staff/${image}`}
            alt="Staff"
          />
        ))}
      </div>

      <div className={styles.icon}>
        <img src="/assets/images/iwd2025/flow.png" alt="Icon" />
      </div>
    </section>
  );
};

export default MessageFooter;
