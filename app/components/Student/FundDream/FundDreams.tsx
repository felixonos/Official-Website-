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
      <Container className={styles.Wrapper2}>
        <Row className={styles.wrapperCont}>
          {/* <Row className="justify-content-end">
            <Col xs={12} md={4} className="d-flex  justify-content-end">
              <img
                src="/assets/images/students/vectorRight.png"
                className="d-flex"
                alt="A3"
                style={{ width: "20%" }}
                loading="lazy"
              />
            </Col>
          </Row> */}
          <Col xs={12} md={5} className={styles.containerLeft}>
            <Col xs={12} md={9}>
              <img
                src="/assets/images/students/CertifiGraphics.png"
                alt=""
                style={{ width: "30%" }}
              />
              <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>
                Fund your dreams, build your future!
              </h1>
            </Col>

            <Col xs={12} md={10}>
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

          <Col xs={12} md={5} className="d-flex justify-content-start">
            <img
              src="/assets/images/students/studentCert.png"
              alt="image here"
              loading="lazy"
              className={styles.firstImgDesktop}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default FundDreams;
