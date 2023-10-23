'use client'
import React from 'react'
import style from './HowItWorksNew.module.css'
import Tabs from '@/node_modules/react-bootstrap/esm/Tabs'
import { Col, Container, Row, Tab } from '@/node_modules/react-bootstrap/esm/index'
import HowItWorkSection from '../../Student/HowItWorks/HowItWorkSection'
import StudentLadypix from "../../../../public/assets/images/students/StudentLadypix.svg";
import Step1Icon from "../../../../public/assets/images/students/studentStep1.svg";
import Step12con from "../../../../public/assets/images/students/studentStep2.svg";
import Step13con from "../../../../public/assets/images/students/studentStep3.svg";
import Step14con from "../../../../public/assets/images/students/studentStep4.svg";
// import styles from "./HowItWorks.module.css";
import arrowIcon from "../../../../public/assets/images/students/studentArrow-forward.svg";
const HowItWorks = () => {



  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById('LonCalculator');
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    // <div>HowItWorks</div>
    <div className={style.pensionlayout}>
      <div className={style.pensioners}>
        <div className={style.pen_topdiv}>
          <div className={style.pensioners_text_container}>
            <p className={style.pensioners_text}>HOW IT WORKS</p>
          </div>
          <h1 className={style.pen_bigtext}>I want to get a loan right away</h1>
          <div className={style.threeIcons}>
            {/* <div><img src="/assets/images/common/A1.svg" alt="A1" /></div>
       <div> <img src="/assets/images/common/A2.svg" alt="A2" /></div>
      <div><img src="/assets/images/common/A3.svg" alt="A3" /></div> */}

            <div className="mb-3" style={{ textAlign: "center" }}>
              <Tabs
                defaultActiveKey="profile"
                id="justify-tab-example"
                className="mb-3"
                justify
                justify-content='space between'
              >

                <Tab
                  eventKey="home"
                  title={
                    <span
                      style={{
                        color: "var(--penaid-grey-g-70, #B5B5B4)",
                        fontFamily: "Satoshi",
                        fontSize: "20px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    >
                      Pensioners
                    </span>
                  }
                >
                  Tab content for Pensioners
                </Tab>
                <Tab
                  eventKey="profile"
                  title={
                    <span
                      style={{
                        color: "var(--penaid-green-g-300, #54C174)",
                        textAlign: "center",
                        fontFamily: "Satoshi",
                        fontSize: "20px",
                        fontStyle: "normal",
                        fontWeight: "700",
                        lineHeight: "normal",
                      }}
                    > Students</span>
                  }
                >

                  {/* Tab content for Students */}
                  {/* <HowItWorkSection></HowItWorkSection> */}
                  <div className={style.hwItWkMainSection}>
            <div className={style.leftImgsc}>
              <img className={style.leftImg} src="/assets/images/students/StudentLadypix.svg" alt="" />
            </div>
            <div className={style.loanSteps}>
              <div className={style.steps}>
                <Container className={style.stepsContainer}>
                  <Row className={style.stepsRow}>
                    <Col className={style.stepsCol}>
                      <div className={style.stepsDetails}>
                        <div className={style.step}>
                          <span className={style.stepsOne}>STEP 1</span>
                          <div className={style.svgIcon}>
                            <img src="/assets/images/students/studentStep1.svg" alt="" />
                          </div>
                        </div>
                        <div className={style.stepOneInst}>
                          <span className={style.stepTxtLg}>
                            Fill in your pension and loan details
                          </span>
                          <span className={style.stepTxtSm}>
                            Tell us your monthly pension and choose the loan
                            structure.
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col className={style.stepScol}>
                      <div className={style.stepsDetails}>
                        <div className={style.step}>
                          <span className={style.stepsOne}>STEP 2</span>
                          <div className={style.svgIcon}>
                            <img src="/assets/images/students/studentStep2.svg" alt="" />
                          </div>
                        </div>
                        <div className={style.stepOneInst}>
                          <span className={style.stepTxtLg}>
                            Fill in your details and documentation
                          </span>
                          <span className={style.stepTxtSm}>
                            Fill out all your details and upload your documents.
                          </span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                  <Row className={style.stepsRow}>
                    <Col className={style.stepsCol}>
                      <div className={style.stepsDetails}>
                        <div className={style.step}>
                          <span className={style.stepsOne}>STEP 3</span>
                          <div className={style.svgIcon}>
                            <img src="/assets/images/students/studentStep3.svg" alt="" />
                          </div>
                        </div>
                        <div className={style.stepOneInst}>
                          <span className={style.stepTxtLg}>
                            Register modes of payment
                          </span>
                          <span className={style.stepTxtSm}>
                            After your loan gets approved in principle, verify
                            your mode of repayment.
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col className={style.stepsCol}>
                      <div className={style.stepsDetails}>
                        <div className={style.step}>
                          <span className={style.stepsOne}>STEP 4</span>
                          <div className={style.svgIcon}>
                            <img src="/assets/images/students/studentStep4.svg"alt="" />
                          </div>
                        </div>
                        <div className={style.stepOneInst}>
                          <span className={style.stepTxtLg}>
                            Loan Approved & Disbursed
                          </span>
                          <span className={style.stepTxtSm}>
                            Your loan gets approved and disbursed after
                            verification of your repayment method.
                          </span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Container>
              </div>
              <div className={style.getLoanStepsBtn}>
                <button className={style.getLoanBtn}>
                  Get a Loan in less than 5 minutes
                </button>
                <div  onClick={scrollToLoanCalculator} className={style.learnMore}>
                  Learn more
                  <img className={style.learnMoreIcon} src="/assets/images/students/studentArrow-forward.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
                </Tab>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks