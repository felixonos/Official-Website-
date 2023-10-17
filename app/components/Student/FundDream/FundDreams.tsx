"use client";
import React from "react";
import fundDreamImg from "../../../../public/assets/images/students/student_fimg.svg";
import fundDreamSVG from "../../../../public/assets/images/students/K9.svg";
import styles from "./FundDreams.module.css";
import Image from "next/image";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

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
          <div className={styles.fdSsvgFile1}>
            <Image src={fundDreamSVG} className={styles.ftxtSvg} alt="" />
          </div>
          <Row className="align-item-center">
            <Col xs={12} md={6} className="text-md-left mb-3 mb-md-0">
                <div className={styles.fdSleftSmSection}>
                  <button className={styles.fdSLfBtn}>
                    Get affordable loans like never before!
                  </button>
                  <div className={styles.fdStxt}>
                    <h1 className={`${styles.fdsBgTxt}`}>
                      Fund your dreams, build your future
                    </h1>
                    <span className={styles.fdsSmTxt}>
                      We are committed to make settling tuition fees easy and
                      affordable to students in underserved communities.
                    </span>
                  </div>
                  <div className={styles.fdSBtnPart}>
                    <button
                      onClick={scrollToLoanCalculator}
                      className={styles.fdSGtLoanBtn}
                    >
                      Get loan in less than 5 minutes
                    </button>
                  </div>
                </div>
            </Col>
            <Col xs={12} md={6} className="align-item-center">
              <div className={styles.fdSImgContainer}>
                <Image
                  src={fundDreamImg}
                  alt="image here"
                  className={styles.fdSImg}
                />
              </div>
            </Col>
          </Row>
        </Container>
    </>
  );
};
export default FundDreams;
