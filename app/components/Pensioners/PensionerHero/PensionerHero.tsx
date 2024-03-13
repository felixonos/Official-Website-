"use client";
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import badgeStyle from "../../Home/PensionVideoScreen/PensionVideoNew.module.css";
import gbStyle from "../../common.module.css";
import styles from "./PensionerHero.module.css";

const PensionerHero = () => {
  // const scrollToLoanCalculator = () => {
  //   // const loanCalculatorElement = document.getElementById("LonCalculator");
  //   // if (loanCalculatorElement) {
  //   //   loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
  //   // }
  // };

  return (
    <Container className={styles.pensionHeroSection}>
      <Row className={styles.wrapperCont}>
        <Col xs={12} md={4} className={styles.containerLeft}>
          <Col xs={12} md={10}>
            <img
              src="/assets/images/pensioners/newpadiLogo.png"
              alt=""
              style={{ width: "20%" }}
            />
            <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>
              A friend to all Pensioners
            </h1>
          </Col>
          <p className={`${styles.pWidth}`}>
            Get quick loans from ₦100,000 to ₦1,000,000
          </p>

          <div>
            <button className={`${styles.widthBtn}`}>
              {/*  onClick={scrollToLoanCalculator} */} Get Started
            </button>
          </div>
        </Col>

        <Col xs={12} md={5} className="position-relative p-0">
          {/* <div className={styles.imageContainer}></div>
           */}
          <img
            src="/assets/images/pensioners/penGraphics.png"
            alt=""
            style={{ width: "100%" }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default PensionerHero;
