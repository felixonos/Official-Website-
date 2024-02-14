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
      <Container>
        <Row className="align-item-center mt-5">
          <Row>
            <Col xs={12} md={4} className="d-flex  justify-content-end">
              <img
                src="/assets/images/students/K9.svg"
                style={{ width: "10%" }}
                className="d-flex  img-fluid w-5"
                alt="A3"
                loading="lazy"
              />
            </Col>
          </Row>
          <Col xs={12} md={6} className="text-md-left mb-3 mb-md-0">
            <Row>
              <Col xs={8} md={7}>
                <span
                  className={`${gbStyle.titleChipSmall} ${styles.titleResponsive} fw-normal text-center letter-spacing-0`}
                >
                  Get affordable loans like never before! 🥳
                </span>
              </Col>
            </Row>
            <Row>
              <Col xs={12}>
                <h1 className={styles.bgHeader}>
                  Fund your dreams, build your future
                </h1>
              </Col>
            </Row>
            <Row>
              <Col xs={11} md={10}>
                <h5 className={`${styles.subTitleTxt}`}>
                  We are committed to make settling tuition fees easy and
                  affordable to students in underserved communities.
                </h5>
              </Col>
            </Row>
            <Row className={styles.btnSection}>
              <Col xs={11} md={7}>
                <button
                  onClick={scrollToLoanCalculator}
                  className={`${gbStyle.primaryButtonGradient} ${styles.btnMobileView} penButton justify-content-center  position-relative w-100`}
                >
                  Get loan in less than 5 minutes
                </button>
              </Col>
            </Row>
          </Col>
          <Col xs={12} md={6} className="d-flex justify-content-start">
            <img
              src="/assets/images/students/student_fimg.svg"
              alt="image here"
              style={{
                width: "100%",
                height: "fit-content",
              }}
              loading="lazy"
              className={styles.firstImgDesktop}
            />
            <img
              style={{
                width: "100%",
                height: "fit-content",
              }}
              className={styles.secondImgMobileView}
              src="/assets/images/students/studentFSImageSmall.svg"
              alt="student"
              loading="lazy"
            />
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default FundDreams;
