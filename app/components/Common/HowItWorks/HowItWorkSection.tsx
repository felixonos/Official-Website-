"use client";
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./HowItWorks.module.css";
import gbStyle from "../../common.module.css";


function HowItWorkSection() {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <Container>
          <Row className="text-center justify-content-center">
              <Col xs={8} md={2}>
                <span className={`${gbStyle.titleChip} ${styles.titleChipExtra} d-flex justify-content-center mb-3 `}>HOW IT WORKS</span>
              </Col>
          </Row>
          <Row className="text-center justify-content-center mb-5">
            <Col xs={12} md={8} className="mb-md-5">
                <h2 className={`${styles.headerMobile} mb-5`}>
                  Get a loan in 4 simple steps
                </h2>
              </Col>
          </Row>
          <Row>
             <Col xs={12} md={6}>
                <div className={styles.leftImgsc}>
                  <img className={styles.leftImg}
                   style={{
                    width: '90%',
                    height:'100%'
                  }}
                  src="/assets/images/students/StudentLadypix.svg" alt="" />
                </div>
             </Col>
             <Col xs={12} md={6} className="mt-5">
                <Container className={styles.stepsContainer}>
                  <Row className="gap-5">
                    <Col className={styles.columnsGap}>
                      <Row>
                        <Col xs={12} md={8} className="d-flex">
                          <span className={`${gbStyle.fontSixTeen} ${styles.lightGreBg} mb-3`}>STEP 1</span>
                        </Col>
                      </Row>
                      <Row>
                      <Col xs={12} md={4}>
                          <img src="/assets/images/students/studentStep1.svg" className="mb-3" alt="" />
                      </Col>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                          Browse Universities and Courses
                        </span>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                        Choose a university course and configure the loan amount
                        </span>
                      </Row>
                    </Col>
                    <Col className="gap-md-5">
                      <Row>
                        <Col  xs={12} md={8} className="d-flex">
                        <span className={`${gbStyle.fontSixTeen} ${styles.lightGreBg} mb-3`}>STEP 2</span>
                        </Col>
                      </Row>
                      <Row>
                        <Col  xs={12} md={4}>
                          <img src="/assets/images/students/studentStep2.svg" className="mb-3" alt="" />
                        </Col>
                      </Row>
                      <Row>
                      <span className={`${gbStyle.fontSixTeen} mb-3`}>
                        Fill Student and Sponsor Details
                      </span>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                          Fill out details for the sponsor as well as the student.
                        </span>
                      </Row>
                    </Col>
                  </Row>
                  <Row className="gap-5">
                    <Col className="gap-md-5">
                      <Row>
                        <Col xs={12} md={8} className="d-flex">
                          <span className={`${gbStyle.fontSixTeen} ${styles.lightGreBg} mb-3`}>STEP 3</span>
                        </Col>
                      </Row>
                      <Row>
                        <Col xs={12} md={4}>
                         <img src="/assets/images/students/studentStep3.svg" className="mb-3" alt="" />
                        </Col>
                      </Row>
                       <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                          Submit Documents
                        </span>
                        </Row>
                        <Row>
                          <span className={`${gbStyle.p1}`}>
                           Submit sponsor and student documents then await verification.
                          </span>
                        </Row>

                    </Col>
                    <Col className="gap-md-5">
                      <Row>
                        <Col xs={12} md={8} className="d-flex">
                          <span className={`${gbStyle.fontSixTeene} ${styles.lightGreBg} mb-3`}>STEP 4</span>
                        </Col>
                      </Row>
                      <Row>
                        <Col xs={12} md={4}>
                          <img src="/assets/images/students/studentStep4.svg" className="mb-3" alt="" />
                        </Col>
                      </Row>

                      <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                          Loan Approved & Disbursed
                        </span>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                          Verify your mode of repayments, upload proof of deposit, 
                          and the loan gets disbursed.
                        </span>
                      </Row>
                    </Col>
                  </Row>
                </Container>
                <Row className={`${styles.buttonItem} mt-3 gap-1`}>
                  <Col xs={8} md={3} className={`${styles.columnElement} flex-grow-1`}>
                    <button onClick={scrollToLoanCalculator} className={`${gbStyle.primaryButtonGradient} ${styles.buttonMobile} mb-5 mt-md-5 penButton`}>
                    Get a Loan in less than 5 minutes
                    </button>
                  </Col>
                  <Col xs={2} md={2} className="text-start mt-md-5 pt-md-2 flex-grow-1">
                    <a
                    onClick={scrollToLoanCalculator}
                    className="mt-md-5 text-decoration-none"
                  >
                    <span className={`${styles.fontMobile}`}>
                      <span className={styles.learnMore}>Learn more</span>
                      <img
                        src="/assets/images/students/studentArrow-forward.svg"
                        alt=""
                     />
                    </span>
                  </a>
                  </Col>
                </Row>

             </Col>
          </Row>
          <Row className="d-md-none">
            <Col xs={12} md={1} className={`${styles.dividerIcons} d-flex gap-4  align-middle justify-content-center`}>
              <div>
                <img src="/assets/images/common/A1.svg" alt="A1" />
              </div>
              <div>
                <img src="/assets/images/common/A2.svg" alt="A2" />
              </div>
              <div>
                <img src="/assets/images/common/A3.svg" alt="A3" />
              </div>
            </Col>
          </Row>
      </Container>

    </>
  );
}
export default HowItWorkSection;
