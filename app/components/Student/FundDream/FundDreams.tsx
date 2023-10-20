"use client";
import React from "react";
import fundDreamImg from "../../../../public/assets/images/students/student_fimg.svg";
import fundDreamSVG from "../../../../public/assets/images/students/K9.svg";
import styles from "./FundDreams.module.css";
import Image from "next/image";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import gbStyle from "../../common.module.css";
import  Button from "react-bootstrap/Button";

export const FundDreams = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
        <Container className="d-flex">
          <Row className="align-item-center mt-5">
          <Row><Col xs={12} md={8} className="d-flex justify-content-center justify-content-md-end" ><Image src={fundDreamSVG} className="d-flex ms-2 img-fluid img-sm"  alt="" /></Col></Row>
            <Col xs={12} md={6} className="text-md-left mb-3 mb-md-0">
                <Row>
                  <Col xs={10} md={6}>
                  <span className={`${gbStyle.titleChipSmall} p-xs-1 text-center`}>
                    Get affordable loans like never before!
                  </span>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <h1 className={`${styles.fdsBgTxt}`}>
                      Fund your dreams, build your future
                    </h1>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <span className={gbStyle.subtitleText}>
                      We are committed to make settling tuition fees easy and
                      affordable to students in underserved communities.
                    </span>
                  </Col>
                </Row>
                 <Row>
                    <Col xs={12} md={7}>
                    <Button
                      onClick={scrollToLoanCalculator}
                      className={`${gbStyle.primaryButtonGradient} penButton justify-content-center mt-5 p-xs-3`}
                    >
                      Get loan in less than 5 minutes
                    </Button>
                    </Col>
                  </Row> 
            </Col>
            <Col xs={12} md={6} className="align-item-center">
              <div className={styles.fdSImgContainer}>
                <Image
                  src={fundDreamImg}
                  alt="image here"
                  className={styles.fdSImg}
                  sizes="100vw"
                   style={{
                     width: '100%',
                     height: 'auto',
                   }}
                />
              </div>
            </Col>
          </Row>
        </Container>
    </>
  );
};
export default FundDreams;
