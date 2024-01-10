"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./PensionerCalculator.module.css";
import { Card } from "react-bootstrap";
import { Col, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";

function PensionerCalculator() {
  const [calculateValue, setCalculateValue] = useState("1,500,000");
  const svgRef = useRef<any>(0);
  const svgRef2 = useRef<any>(0);
  const [inputAmount, setInputAmount] = useState(0);

  useEffect(() => {
    const amountTextElement =
      svgRef?.current?.contentDocument?.getElementById("amountId");
    const mobileChartAmount =
      svgRef2?.current?.contentDocument?.getElementById("amountId");
    if (amountTextElement) {
      const amount = inputAmount.toLocaleString();
      amountTextElement.textContent = `₦${amount}`;
      if (inputAmount > 1000000) {
        amountTextElement.textContent = `₦${1000000 + "..."}`;
      } else {
        amountTextElement.textContent = `₦${amount}`;
      }
    } else if (mobileChartAmount) {
      const amount = inputAmount.toLocaleString();
      mobileChartAmount.textContent = `₦${amount}`;
      if (inputAmount > 1000000) {
        mobileChartAmount.textContent = `₦${1000000 + "..."}`;
      } else {
        mobileChartAmount.textContent = `₦${amount}`;
      }
    }
  }, [inputAmount]);

  const onGetStarted = () => {
    // window.open("https://edu.penaid.co/#/auth/login", "_blank");
    window.open(`${process.env.NEXT_PUBLIC_SLA_B2C_WEBSITE}auth/login`);
  };

  const onAmountChange = (value: any) => {
    console.log("value", value);
    setInputAmount(value);
    const numericValue = parseFloat(value);
    const loanAmount = numericValue * 4;
    if (!isNaN(loanAmount)) {
      const formattedValue: any = loanAmount.toLocaleString();
      setCalculateValue(formattedValue);
    } else {
      setCalculateValue(value);
    }
  };
  return (
    <>
      <Card
        className={`${styles.calculatorCard} w-100 mt-md-5 border-0 mb-5 rounded-0`}
      >
        <div
          id="LonCalculator"
          className={`${styles.content} mt-md-2 d-flex justify-content-center`}
        >
          <Col xs={12} md={6} className={`${styles.firstSectionMobile}`}>
            <Row className={`${styles.calPaddingMobile}`}>
              <Col xs={12} md={4}>
                <span className={`${gbStyle.titleChip} ${gbStyle.grey}`}>
                  Calculator
                </span>
              </Col>
              <Col xs={12} md={10}>
                <h2
                  className={`${styles.calDetailsLgTxt} text-md text-start mt-3`}
                >
                  Relax, we&rsquo;ve got the math covered.
                </h2>
              </Col>
              <Col xs={12} md={9}>
                <span
                  className={`${gbStyle.subtitleText} ${styles.descMobile} d-flex mt-3 text-md fw-light`}
                >
                  Just tell us the numbers, and we’ll whiz it up!.
                </span>
              </Col>
            </Row>
          </Col>
          <Col xs={12} md={6} className="mt-5 flex-grow-1">
            <Card className="p-4 rounded-4 border-0 d-flex">
              <Row className="d-flex text-center justify-content-center">
                <Col xs={12} md={4}>
                  <span className={`${gbStyle.subtitleText} fw-bold`}>
                    Loan Calculator
                  </span>
                </Col>
                <Col xs={12} md={9}>
                  <span className={`${gbStyle.fontFourTeen} fw-1`}>
                    The calculated amount is an approximate. The exact terms of
                    the loan are determined individually.
                  </span>
                </Col>
              </Row>
              {/* big screeen */}
              <div className={styles.bigScreenSection}>
                <Row className="gap-md-5">
                  <Col md={6}>
                    <span
                      className={`${gbStyle.fontSixTeen} ${styles.chooseOptionTitle}`}
                    >
                      Choose an option
                    </span>
                    <ul>
                      <li
                        className={`${styles.listItemSection} list-group-item`}
                      >
                        <input
                          className={`${styles.checkStyle} form-check-input me-1`}
                          type="radio"
                          value="radio1"
                          id="radio1"
                          name="user"
                          aria-label="..."
                        />
                        <label
                          htmlFor="radio1"
                          className={`${gbStyle.fontSixTeen} ${gbStyle.pointer} fw-light ms-2`}
                        >
                          I need a tuition loan
                        </label>
                      </li>
                      <li className="list-group-item">
                        <input
                          className={`${styles.checkStyle} form-check-input me-1`}
                          type="radio"
                          value="radio2"
                          name="user"
                          id="radio2"
                          aria-label="..."
                        />
                        <label
                          htmlFor="radio2"
                          className={`${gbStyle.fontSixTeen} ${gbStyle.pointer} fw-light ms-2`}
                        >
                          I am a pensioner
                        </label>
                      </li>
                    </ul>

                    <Row>
                      <Col xs={12} md={12} className={styles.descriptionTitle}>
                        <span className={`${gbStyle.fontSixTeen}`}>
                          How much do you make monthly?
                        </span>
                      </Col>
                      <Col xs={12} md={12} className={styles.inputSection}>
                        <input
                          onChange={(e) => onAmountChange(e.target.value)}
                          placeholder="Enter an amount"
                          className={`${styles.formInput}`}
                          type="text"
                        />
                      </Col>
                    </Row>

                    <Row className={styles.amountSection}>
                      <Col
                        xs={12}
                        md={12}
                        className="text-center text-md-start"
                      >
                        <span className={styles.smallTitle}>
                          You can get a loan up to
                        </span>
                      </Col>
                      <Col
                        xs={12}
                        md={12}
                        className="text-center text-md-start"
                      >
                        <span className={styles.amountStyle}>
                          {inputAmount > 10000000
                            ? "Value Exceeded"
                            : `₦${calculateValue}`}
                        </span>
                      </Col>
                    </Row>

                    <Row className={`${styles.btnSections}`}>
                      <Col xs={{ order: "last" }}>
                        <button
                          onClick={onGetStarted}
                          className={`${styles.buttonSyle} ${gbStyle.primaryButtonGradient} penButton fontWeight ${gbStyle.buttonProp}`}
                        >
                          Get Started
                          <img
                            src="/assets/images/students/ion_arrow-forward.svg"
                            className="mt-1"
                            alt="arrow"
                            loading="lazy"
                          />
                        </button>
                      </Col>
                    </Row>
                  </Col>
                  <Col md={3} className={styles.piechartSection}>
                    <object
                      data="/assets/images/students/pieCahrtNew.svg"
                      type="image/svg+xml"
                      ref={svgRef}
                      className={`${styles.imgMobile} w-100`}
                    ></object>
                  </Col>
                </Row>
              </div>

              <Col className={`${styles.smallScreenSection} gap-md-5`}>
                <Row>
                  <Col xs={12} className="mb-2 text-center text-md-start">
                    <span className={styles.smallTitle}>
                      You can get a loan up to
                    </span>
                  </Col>
                  <Col xs={12} className="mb-3 text-center text-md-start">
                    <span className={styles.amountStyle}>
                      {inputAmount > 10000000
                        ? "Value Exceeded"
                        : `₦${calculateValue}`}
                    </span>
                  </Col>
                  <Col xs={12} className="mb-3 text-center text-md-start">
                    <object
                      data="/assets/images/students/hero-pie-chart.svg"
                      type="image/svg+xml"
                      ref={svgRef2}
                      className={`${styles.imgMobile} top-0 w-100`}
                    ></object>
                  </Col>
                </Row>
                <Row>
                  <span className={`${gbStyle.fontSixTeen}`}>
                    Choose an option
                  </span>
                  <ul>
                    <li className="list-group-item">
                      <input
                        className={`${styles.checkStyle} form-check-input me-1`}
                        type="radio"
                        value=""
                        name="radio1"
                        aria-label="..."
                      />
                      <span className={`${gbStyle.fontSixTeen} fw-light ms-2`}>
                        I need a tuition loan
                      </span>
                    </li>
                    <li className="list-group-item">
                      <input
                        className={`${styles.checkStyle} form-check-input me-1`}
                        type="radio"
                        value=""
                        name="radio1"
                        aria-label="..."
                      />
                      <span className={`${gbStyle.fontSixTeen} fw-light ms-2`}>
                        I am a pensioner
                      </span>
                    </li>
                  </ul>
                </Row>
                <Row>
                  <Col xs={12}>
                    <span className={`${gbStyle.fontSixTeen} mt-2`}>
                      How much do you make monthly?
                    </span>
                  </Col>
                  <Col xs={12} className="mt-3 mb-3">
                    <input
                      onChange={(e) => onAmountChange(e.target.value)}
                      placeholder="Enter an amount"
                      className={styles.formInput}
                      type="text"
                    />
                  </Col>
                  <Col xs={12} className="mt-3 mb-3">
                    <button
                      onClick={onGetStarted}
                      className={`${styles.buttonSyle} ${gbStyle.primaryButtonGradient} penButton fontWeight ${gbStyle.buttonProp}`}
                    >
                      Get Started
                      <img
                        src="/assets/images/students/ion_arrow-forward.svg"
                        className={`${styles.btnIcon} mt-1`}
                        alt="arrow"
                        loading="lazy"
                      />
                    </button>
                  </Col>
                </Row>
              </Col>
            </Card>
          </Col>
        </div>
      </Card>
    </>
  );
}

export default PensionerCalculator;
