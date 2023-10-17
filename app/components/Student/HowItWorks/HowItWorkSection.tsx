"use client";
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import StudentLadypix from "../../../../public/assets/images/students/StudentLadypix.svg";
import Step1Icon from "../../../../public/assets/images/students/studentStep1.svg";
import Step12con from "../../../../public/assets/images/students/studentStep2.svg";
import Step13con from "../../../../public/assets/images/students/studentStep3.svg";
import Step14con from "../../../../public/assets/images/students/studentStep4.svg";
import styles from "./HowItWorks.module.css";
import arrowIcon from "../../../../public/assets/images/students/studentArrow-forward.svg";

import Image from "next/image";

function HowItWorkSection() {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <Container className={styles.howItWorks}>
        <div className={styles.howItWorksSection}>
          <Row>
            <div className={styles.btnTextSection}>
              <button className={styles.howItWorksBtn}>HOW IT WORKS</button>
              <span className={styles.howItWorksTxt}>
                Get a loan in 4 simple steps
              </span>
            </div>
          </Row>

         
          {/* <div className={styles.hwItWkMainSection}> */}
          <Row>
             <Col xs={12} md={6}>
                <div className={styles.leftImgsc}>
                  <Image className={styles.leftImg} src={StudentLadypix} alt="" />
                </div>
             </Col> 
             <Col xs={12} md={6}>
             <div className={styles.loanSteps}>
              <div className={styles.steps}>
                <Container className={styles.stepsContainer}>
                  <Row className={styles.stepsRow}>
                    <Col className={styles.stepsCol}>
                      <div className={styles.stepsDetails}>
                        <div className={styles.step}>
                          <span className={styles.stepsOne}>STEP 1</span>
                          <div className={styles.svgIcon}>
                            <Image src={Step1Icon} alt="" />
                          </div>
                        </div>
                        <div className={styles.stepOneInst}>
                          <span className={styles.stepTxtLg}>
                            Fill in your pension and loan details
                          </span>
                          <span className={styles.stepTxtSm}>
                            Tell us your monthly pension and choose the loan
                            structure.
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col className={styles.stepScol}>
                      <div className={styles.stepsDetails}>
                        <div className={styles.step}>
                          <span className={styles.stepsOne}>STEP 2</span>
                          <div className={styles.svgIcon}>
                            <Image src={Step12con} alt="" />
                          </div>
                        </div>
                        <div className={styles.stepOneInst}>
                          <span className={styles.stepTxtLg}>
                            Fill in your details and documentation
                          </span>
                          <span className={styles.stepTxtSm}>
                            Fill out all your details and upload your documents.
                          </span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                  <Row className={styles.stepsRow}>
                    <Col className={styles.stepsCol}>
                      <div className={styles.stepsDetails}>
                        <div className={styles.step}>
                          <span className={styles.stepsOne}>STEP 3</span>
                          <div className={styles.svgIcon}>
                            <Image src={Step13con} alt="" />
                          </div>
                        </div>
                        <div className={styles.stepOneInst}>
                          <span className={styles.stepTxtLg}>
                            Register modes of payment
                          </span>
                          <span className={styles.stepTxtSm}>
                            After your loan gets approved in principle, verify
                            your mode of repayment.
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col className={styles.stepsCol}>
                      <div className={styles.stepsDetails}>
                        <div className={styles.step}>
                          <span className={styles.stepsOne}>STEP 4</span>
                          <div className={styles.svgIcon}>
                            <Image src={Step14con} alt="" />
                          </div>
                        </div>
                        <div className={styles.stepOneInst}>
                          <span className={styles.stepTxtLg}>
                            Loan Approved & Disbursed
                          </span>
                          <span className={styles.stepTxtSm}>
                            Your loan gets approved and disbursed after
                            verification of your repayment method.
                          </span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Container>
              </div>
              <div className={styles.getLoanStepsBtn}>
                <button className={styles.getLoanBtn}>
                  Get a Loan in less than 5 minutes
                </button>
                <a
                  onClick={scrollToLoanCalculator}
                  className={styles.learnMore}
                >
                  Learn more
                  <Image
                    className={styles.learnMoreIcon}
                    src={arrowIcon}
                    alt=""
                  />
                </a>
              </div>
            </div>
             </Col>
          </Row>  
          {/* </div> */}
        </div>
      </Container>
    </>
  );
}
export default HowItWorkSection;
