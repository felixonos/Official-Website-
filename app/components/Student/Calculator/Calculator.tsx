"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Calculator.module.css";
import arrowIcon from "../../../../public/assets/images/students/ion_arrow-forward.svg";
import Image from "next/image";
import { Button, Card, Form } from "react-bootstrap";
import { Container, Col, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";
import pieChart from "../../../../public/assets/images/students/hero-pie-chart.svg";
import forwardIcon from "../../../../public/assets/images/students/calculator-btn-icon-ion_arrow-forward.svg";

function LoanCalculator() {
  const [calculateValue, setCalculateValue] = useState(0);
  const svgRef = useRef<any>(null);
  const [inputAmount, setInputAmount] = useState(0);

  useEffect(() => {
    const amountTextElement =
      svgRef?.current?.contentDocument?.getElementById("loanAmountValue");
    if (amountTextElement) {
      const amount = inputAmount.toLocaleString();
      amountTextElement.textContent = `₦${amount}`;
    }
  }, [inputAmount]);

  const onAmountChange = (value: any) => {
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
      <Row id="LonCalculator" className={styles.mainSection}>
        <Col xs={12} md={6}>
          <div className={styles.details}>
            <button className={styles.btnDetails}>Calculator</button>
            <h1 className={`${styles.calDetailsLgTxt} text-md`}>
              We do the heavy maths for you
            </h1>
            <span className={`${styles.calDetailsSmTxt} text-md`}>
              Quickly calculate how much you are able to access with our
              calculator. This doesn’t determine how much we give you
              eventually.
            </span>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <Card>
            <Row className="d-flex text-center justify-content-center">
              <Col xs={12} md={4}>
                <span className={`${gbStyle.subtitleText} fw-bold`}>Loan Calculator</span>
              </Col>
              <Col xs={12} md={9}>
                <p className={gbStyle.fontFourTeen}>
                  The calculated amount is an approximate. The exact terms of
                  the loan are determined individually.
                </p>
              </Col>
            </Row>
            <Row>
              <Col>
                <span className={`${gbStyle.fontSixTeen} fw-normal`}>Choose an option</span>
                <ul>
                  <li className="list-group-item">
                    <input
                      className="form-check-input me-1"
                      type="checkbox"
                      value=""
                      aria-label="..."
                    />
                    <span className={`${gbStyle.fontSixTeen} fw-light ms-2`}>I need a tuition loan</span>
                  </li>
                  <li className="list-group-item">
                    <input
                      className="form-check-input me-1"
                      type="checkbox"
                      value=""
                      aria-label="..."
                    />
                    <span className={`${gbStyle.fontSixTeen} fw-light ms-2`}>I am a pensioner</span>
                  </li>
                </ul>
                <Row>
                  <Col xs={12} md={10}>
                  <span className={`${gbStyle.fontSixTeen} fw-normal mt-2`}>How much do you make monthly?</span>
                  </Col>
                  <Col xs={12} md={8} className="mt-3 mb-3">
                  <input
                      placeholder="Enter an amount"
                      className={styles.formInput}
                      type="text"
                    />
                  </Col>
                </Row>
                
                <Row>
                  <Col xs={12} md={5} className="mb-2">
                    <span className={styles.smallTitle}>You can get a loan up to</span>
                  </Col>
                  <Col xs={12} md={10} className="mb-3">
                  <span className={styles.amountStyle}>₦1,500,000</span>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <Button className={`${gbStyle.primaryButtonGradient} penButton`}>Get Started</Button>
                    <Image src={forwardIcon} alt=""/>
                  </Col>
                </Row>
              </Col>
              <Col>
                <Image src={pieChart} alt="" />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </>
  );
}

export default LoanCalculator;
