"use client";
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./HowItWorks.module.css";
import gbStyle from "../../common.module.css";
interface Step {
  id: string;
  title: string;
  description: string;
  imgSrc: string;
}

interface HowItWorkSectionProps {
  steps: Step[];
  imagePath: string;
}

const HowItWorkSection: React.FC<HowItWorkSectionProps> = ({
  steps,
  imagePath,
}) => {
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
            <span
              className={`${gbStyle.titleChip} ${styles.titleChipExtra} d-flex justify-content-center mb-3 `}
            >
              HOW IT WORKS
            </span>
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
              <img
                className={styles.leftImg}
                style={{
                  width: "90%",
                  height: "100%",
                }}
                src={imagePath}
                alt="left image"
                loading="lazy"
              />
            </div>
          </Col>
          <Col xs={12} md={6} className="mt-5">
            <Container className={styles.stepsContainer}>
              {Array.from(
                { length: Math.ceil(steps.length / 2) },
                (_, i) => i * 2
              ).map((stepIndex) => (
                <Row className="gap-5" key={steps[stepIndex].id}>
                  {steps.slice(stepIndex, stepIndex + 2).map((step) => (
                    <Col
                      className={`gap-md-5 ${styles.columnsGap}`}
                      key={step.id}
                    >
                      <Row>
                        <Col xs={12} md={8} className="d-flex">
                          <span
                            className={`${gbStyle.fontSixTeen} ${styles.lightGreBg} mb-3`}
                          >
                            {step.id}
                          </span>
                        </Col>
                      </Row>
                      <Row>
                        <Col xs={12} md={4}>
                          <img
                            src={step.imgSrc}
                            className={`mb-3 ${styles.imgStep}`}
                            alt="step"
                            loading="lazy"
                          />
                        </Col>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.fontSixTeen} mb-3`}>
                          {step.title}
                        </span>
                      </Row>
                      <Row>
                        <span className={`${gbStyle.p1}`}>
                          {step.description}
                        </span>
                      </Row>
                    </Col>
                  ))}
                </Row>
              ))}
            </Container>
            <Row className={`${styles.buttonItem} mt-3`}>
              {/* <Col xs={12} md={12} >


                  </Col> */}
              <div className={`${styles.columnElement} d-flex w-100`}>
                <button
                  onClick={scrollToLoanCalculator}
                  className={`${gbStyle.primaryButtonGradient} ${styles.buttonMobile} mb-5 mt-md-5 penButton`}
                >
                  Get a Loan in less than 5 minutes
                </button>

                <a
                  onClick={scrollToLoanCalculator}
                  className={`${styles.anchorSection} ms-3  text-decoration-none`}
                >
                  <span className={`${styles.fontMobile}`}>
                    <span className={styles.learnMore}>
                      Learn More
                      <img
                        src="/assets/images/students/greenArrow.svg"
                        alt="green arrow"
                        loading="lazy"
                        className={`${styles.pointerIcon} align-text-bottom`}
                      />
                    </span>
                  </span>
                </a>
              </div>
            </Row>
          </Col>
        </Row>
        <Row className="d-md-none">
          <Col
            xs={12}
            md={1}
            className={`${styles.dividerIcons} d-flex gap-4  align-middle justify-content-center`}
          >
            <div>
              <img src="/assets/images/common/A1.svg" alt="A1" loading="lazy" />
            </div>
            <div>
              <img src="/assets/images/common/A2.svg" alt="A2" loading="lazy" />
            </div>
            <div>
              <img src="/assets/images/common/A3.svg" alt="A3" loading="lazy" />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default HowItWorkSection;
