"use client";
import React from "react";
import styles from "./FundDreams.module.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import gbStyle from "../../common.module.css";
import smallImg from "../../../../public/assets/images/students/studentFSImageSmall.svg";

export const FundDreams = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <section className={styles.heroWrapper}>
        <div className="container2">
          <Row className={styles.wrapperCont}>
            <Col xs={12} md={6} className={styles.containerLeft}>
              <Col xs={12} md={10}>
                <img
                  src="/assets/images/students/CertifiGraphics.png"
                  alt=""
                  style={{ width: "30%", paddingBottom: "16px" }}
                />
                <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>
                  Fund your dreams, build your future!
                </h1>
              </Col>

              <Col xs={12} md={8}>
                <p className={`${styles.pWidth}`}>
                  We are committed to make settling tuition fees easy and
                  affordable to students in underserved communities.
                </p>
              </Col>

              <div>
                <button
                  onClick={scrollToLoanCalculator}
                  className={styles.primaryButtonGradient}
                >
                  Get Started
                </button>
              </div>
            </Col>

            <Col xs={12} md={5} className="d-flex justify-content-center">
              <img
                src="/assets/images/students/studentCert.png"
                alt="image here"
                loading="lazy"
                className={styles.firstImgDesktop}
              />
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
};
export default FundDreams;
