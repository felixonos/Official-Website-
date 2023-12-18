"use client";
import React from "react";
import style from "./HowItWorksNew.module.css";
import Tabs from "@/node_modules/react-bootstrap/esm/Tabs";
import {
  Col,
  Container,
  Row,
  Tab,
} from "@/node_modules/react-bootstrap/esm/index";
import HowItWorkSection from "../../Common/HowItWorks/HowItWorkSection";
import StudentLadypix from "../../../../assets/images/students/StudentLadypix.svg";
import pensionWoman from "../../../../assets/images/common/pensionWoman.svg";
import Step1Icon from "../../../../assets/images/students/studentStep1.svg";
import Step12con from "../../../../assets/images/students/studentStep2.svg";
import Step13con from "../../../../assets/images/students/studentStep3.svg";
import Step14con from "../../../../assets/images/students/studentStep4.svg";
import "./HowItWorks.css";
import arrowIcon from "../../../../assets/images/students/studentArrow-forward.svg";
import gblStyle from "../../common.module.css";
import gbStyle from "../../common.module.css";
import { Button } from "react-bootstrap";

const HowItWorks = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    // <div>HowItWorks</div>

    <Container className={style.contLayer}>
      <Row className="d-flex flex-column align-items-center gap-3 ">
        <Col
          xs={6}
          md={2}
          className={`${gblStyle.titleChip} ${gblStyle.orange} text-center`}
        >
          HOW IT WORKS
        </Col>
        <Col>
          {/* what customer say */}
          <h2 className="">I want to get a loan right away</h2>
        </Col>
      </Row>
      <Tabs
        defaultActiveKey="pensioners"
        id="loan-tabs"
        className="infoTabContainer"
      >
        <Tab
          eventKey="pensioners"
          title="Pensioners "
          className="pensionerInfoTab"
        >
          <HowPensionWorks />
        </Tab>
        <Tab
          eventKey="students"
          title="Students"
          className={style.studentInfoTab}
        >
          <HowStudentWorks />
        </Tab>
      </Tabs>

      {/*  */}
      <Row
        className="d-flex flex-row align-items-center"
        style={{ marginTop: "150px" }}
      >
        <Col className="d-flex justify-content-center">
          <img
            src="/assets/images/common/threeStars.svg"
            alt="A1"
            loading="lazy"
          />
        </Col>
      </Row>
    </Container>
  );
};

const HowPensionWorks = () => {
  return (
    // <h1>Pension</h1>
    <>
      <Container className={style.contLayer}>
        <Row>
          <Col xs={12} md={6}>
            <div className={style.leftImgsc}>
              <img
                className={style.leftImg}
                style={{
                  width: "90%",
                  height: "100%",
                }}
                src="/assets/images/common/pensionWoman.svg"
                alt="pensioner"
                loading="lazy"
              />
            </div>
          </Col>
          <Col xs={12} md={6} className="mt-5">
            <Container className={style.stepsContainer}>
              <Row className="gap-5">
                <Col className={style.columnsGap}>
                  <Row>
                    <Col xs={12} md={8} className="d-flex">
                      <span
                        className={`${gbStyle.fontSixTeen} ${style.lightGreBg} mb-3`}
                      >
                        STEP 1
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/students/studentStep1.svg"
                        className="mb-3"
                        alt="student"
                        loading="lazy"
                      />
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
                    <Col xs={12} md={8} className="d-flex">
                      <span
                        className={`${gbStyle.fontSixTeen} ${style.lightGreBg} mb-3`}
                      >
                        STEP 2
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/students/studentStep2.svg"
                        className="mb-3"
                        alt="student"
                        loading="lazy"
                      />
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
                      <span
                        className={`${gbStyle.fontSixTeen} ${style.lightGreBg} mb-3`}
                      >
                        STEP 3
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/students/studentStep3.svg"
                        className="mb-3"
                        alt="student step"
                        loading="lazy"
                      />
                    </Col>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.fontSixTeen} mb-3`}>
                      Register modes of payment
                    </span>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.p1}`}>
                      After your loan gets approved in principle, verify your
                      mode of repayment.
                    </span>
                  </Row>
                </Col>
                <Col className="gap-md-5">
                  <Row>
                    <Col xs={12} md={8} className="d-flex">
                      <span
                        className={`${gbStyle.fontSixTeene} ${style.lightGreBg} mb-3`}
                      >
                        STEP 4
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/students/studentStep4.svg"
                        className="mb-3"
                        alt="student step"
                        loading="lazy"
                      />
                    </Col>
                  </Row>

                  <Row>
                    <span className={`${gbStyle.fontSixTeen} mb-3`}>
                      Loan Approved & Disbursed
                    </span>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.p1}`}>
                      Your loan gets approved and disbursed after verification
                      of your repayment method.
                    </span>
                  </Row>
                </Col>
              </Row>

              <Row className="mt-2">
                <Col xs={8} md={3} className="flex-grow-1">
                  <div
                    className={`${style.btnlayer} d-flex justify-content-start  mt-1`}
                  >
                    <button
                      className={`${gbStyle.primaryButtonGradient} penButton`}
                    >
                      Get a Loan in less than 5 minutes
                    </button>
                    <a
                      href="#"
                      className={`${style.learn} text-center align-self-center`}
                      style={{ color: "#3B8751", textDecoration: "none" }}
                    >
                      Learn More
                      <img
                        src="/assets/images/common/greenArrow.svg"
                        alt="arrow"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </Col>
              </Row>
            </Container>

            {/* <Row className="mt-3">
                  <Col xs={8} md={3} className="flex-grow-1">
                    <Button onClick={scrollToLoanCalculator} className={`${gbStyle.primaryButtonGradient} ${style.buttonMobile} mb-5 mt-md-5 penButton`}>
                    Get a Loan in less than 5 minutes
                    </Button>
                  </Col>
                  <Col xs={4} md={2} className="mt-md-5 pt-md-2 flex-grow-1">
                    <a
                    onClick={scrollToLoanCalculator}
                    className="mt-md-5"
                  >
                    <span className={`${style.fontMobile}`}>
                      Learn more
                      <img
                        src={arrowIcon}
                        alt=""
                      />
                    </span>
                  </a>
                  </Col>
                </Row> */}
          </Col>
        </Row>
      </Container>
    </>
  );
};

const HowStudentWorks = () => {
  return (
    <>
      {/* <h1>Student</h1> */}
      <Container className={style.contLayer}>
        <Row>
          <Col xs={12} md={6}>
            <div className={style.leftImgsc}>
              <img
                className={style.leftImg}
                style={{
                  width: "90%",
                  height: "100%",
                }}
                src="/assets/images/students/StudentLadypix.svg"
                alt="student lady"
                loading="lazy"
              />
            </div>
          </Col>
          <Col xs={12} md={6} className="mt-5">
            <Container className={style.stepsContainer}>
              <Row className="gap-5">
                <Col className={style.columnsGap}>
                  <Row>
                    <Col xs={12} md={8} className="d-flex">
                      <span
                        className={`${gbStyle.fontSixTeen} ${style.lightGreBg} mb-3`}
                      >
                        STEP 1
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/common/gradIcon.svg"
                        className="mb-3"
                        alt="gradIcon"
                        loading="lazy"
                      />
                    </Col>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.fontSixTeen} mb-3`}>
                      Browse Universities and Courses
                    </span>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.p1}`}>
                      Select University Course & Configure Loan Amount
                    </span>
                  </Row>
                </Col>
                <Col className="gap-md-5">
                  <Row>
                    <Col xs={12} md={8} className="d-flex">
                      <span
                        className={`${gbStyle.fontSixTeen} ${style.lightGreBg} mb-3`}
                      >
                        STEP 2
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/common/gradIcon2.svg"
                        className="mb-3"
                        alt="gradIcon"
                        loading="lazy"
                      />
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
                      <span
                        className={`${gbStyle.fontSixTeen} ${style.lightGreBg} mb-3`}
                      >
                        STEP 3
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/common/gradIcon3.svg"
                        className="mb-3"
                        alt="gradIcon"
                        loading="lazy"
                      />
                    </Col>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.fontSixTeen} mb-3`}>
                      Submit Documents
                    </span>
                  </Row>
                  <Row>
                    <span className={`${gbStyle.p1}`}>
                      Submit sponsor and student documents then await
                      verification.
                    </span>
                  </Row>
                </Col>
                <Col className="gap-md-5">
                  <Row>
                    <Col xs={12} md={8} className="d-flex">
                      <span
                        className={`${gbStyle.fontSixTeene} ${style.lightGreBg} mb-3`}
                      >
                        STEP 4
                      </span>
                    </Col>
                  </Row>
                  <Row>
                    <Col xs={12} md={4}>
                      <img
                        src="/assets/images/students/studentStep4.svg"
                        className="mb-3"
                        alt="student"
                        loading="lazy"
                      />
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

              <Row className="mt-2">
                <Col xs={8} md={3} className="flex-grow-1">
                  <div
                    className={`${style.btnlayer} d-flex justify-content-start  mt-1`}
                  >
                    <button
                      className={`${gbStyle.primaryButtonGradient} penButton`}
                    >
                      Get a Loan in less than 5 minutes
                    </button>
                    <a
                      href="#"
                      className={`${style.learn} text-center align-self-center`}
                      style={{ color: "#3B8751", textDecoration: "none" }}
                    >
                      Learn More
                      <img
                        src="/assets/images/common/greenArrow.svg"
                        alt="greenArrow"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </Col>
              </Row>
            </Container>
            {/* <Row className="mt-3">
                  <Col xs={8} md={3} className="flex-grow-1">
                    <Button onClick={scrollToLoanCalculator} className={`${gbStyle.primaryButtonGradient} ${style.buttonMobile} mb-5 mt-md-5 penButton`}>
                    Get a Loan in less than 5 minutes
                    </Button>
                  </Col>
                  <Col xs={4} md={2} className="mt-md-5 pt-md-2 flex-grow-1">
                    <a
                    onClick={scrollToLoanCalculator}
                    className="mt-md-5"
                  >
                    <span className={`${style.fontMobile}`}>
                      Learn more
                      <img
                        src={arrowIcon}
                        alt=""
                      />
                    </span>
                  </a>
                  </Col>
                </Row> */}
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default HowItWorks;
