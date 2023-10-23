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
import gbStyle from "../../common.module.css";
import Image from "next/image";
import  Button  from "react-bootstrap/Button";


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
                <span className={`${styles.smallChip} p-xs-2 justify-content-center mb-3 `}>HOW IT WORKS</span>
              </Col>
          </Row>
          <Row className="text-center justify-content-center mb-5">
            <Col xs={12} md={8} className="mb-5">
                <span className={`${styles.bgHeader} ${styles.headerMobile} mb-5`}>
                  Get a loan in 4 simple steps
                </span>
              </Col>
          </Row>
          <Row>
             <Col xs={12} md={6}>
                <div className={styles.leftImgsc}>
                  <Image className={styles.leftImg} 
                   style={{
                    width: '90%',
                    height:'100%'
                  }}
                  src={StudentLadypix} alt="" />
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
                          <Image src={Step1Icon} className="mb-3" alt="" />
                      </Col>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                          Fill in your pension and loan details
                        </span>
                      </Row> 
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                          Tell us your monthly pension and choose the loan
                          structure.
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
                          <Image src={Step12con} className="mb-3" alt="" />
                        </Col>
                      </Row>  
                      <Row>
                      <span className={`${gbStyle.fontSixTeen} mb-3`}>
                        Fill in your details and documentation
                      </span>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                          Fill out all your details and upload your documents.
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
                         <Image src={Step13con} className="mb-3" alt="" />
                        </Col>
                      </Row>
                       <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                          Register modes of payment
                        </span>
                        </Row>   
                        <Row>
                          <span className={`${gbStyle.p1}`}>
                            After your loan gets approved in principle, verify
                            your mode of repayment.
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
                          <Image src={Step14con} className="mb-3" alt="" />
                        </Col>
                      </Row>

                      <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                            Loan Approved & Disbursed
                        </span>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                          Your loan gets approved and disbursed after
                          verification of your repayment method.
                        </span>
                      </Row>
                    </Col>
                  </Row>
                </Container>
                <Row className="mt-3">
                  <Col xs={6} md={3} className="flex-grow-1">
                    <Button onClick={scrollToLoanCalculator} className={`${gbStyle.primaryButtonGradient} ${styles.buttonMobile} mb-5 mt-md-5 penButton`}>
                    Get a Loan in less than 5 minutes
                    </Button>
                  </Col>
                  <Col xs={4} md={2} className="text-start mt-md-5 pt-md-2 flex-grow-1">
                    <a
                    onClick={scrollToLoanCalculator}
                    className="mt-md-5"
                  >
                    <span className={`${styles.fontMobile}`}>
                      Learn more
                      <Image
                        src={arrowIcon}
                        alt=""
                      /> 
                    </span>
                  </a>
                  </Col>
                </Row>
                
             </Col>
          </Row>  
      </Container>
      
    </>
  );
}
export default HowItWorkSection;
