"use client";
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import badgeStyle from "../../Home/PensionVideoScreen/PensionVideoNew.module.css";
import gbStyle from "../../common.module.css";
import styles from "./PensionerHero.module.css";

const PensionerHero = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Container className={styles.pensionHeroSection}>
      <Row>
        <Col xs={12} md={7} className="position-relative">
          <img
            className={`${styles.greenStar}`}
            src="/assets/images/pensioners/long-star.svg"
            alt="long star"
            loading="lazy"
          />
          <p className={`${styles.homeChip}`}>
            {" "}
            Now, pensioners can access affordable loans! 🥳{" "}
          </p>
          <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>
            Get instant financing from
            <div className={styles.textColorGradient}>
              ₦100,000 to ₦1,000,000
            </div>
          </h1>
          <p className={`${styles.pWidth}`}>
            We provide social and economic safety nets to pensioners to help
            them achieve their life-long dreams.
          </p>
          <button
            className={`${gbStyle.buttonProp} ${styles.widthBtn}`}
            onClick={scrollToLoanCalculator}
          >
            {" "}
            Get a Loan in Less than 5 minutes{" "}
          </button>
        </Col>
        <Col xs={12} md={5} className="position-relative">
          <div className={styles.imageContainer}></div>
        </Col>
      </Row>
    </Container>
  );
};

export default PensionerHero;
