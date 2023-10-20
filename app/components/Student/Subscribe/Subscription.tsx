import React from "react";
import styles from "./Subscribe.module.css";
import { Container } from "react-bootstrap";

function Subscription() {
  return (
    <>
      <Container className={styles.neverMissUpdateSection}>
        <div className={styles.subscribeSection}>
          <div className={styles.subHeaders}>
            <span className={styles.sectionHeader}>
              Never miss an update from us!
            </span>
            <span className={styles.sectionSmTx}>
              Subscribe to our newsletter to get occasional emails from us about
              our new offerings.
            </span>
            <form action="">
              <div className={styles.formGroup}>
                <input type="text" placeholder="Enter your email address here" className={styles.formControls} />
                <button className={styles.subscribeBtn}>Subscribe</button>
              </div>
              </form>
            </div>             
        </div>
      </Container>
    </>
  );
}

export default Subscription;
