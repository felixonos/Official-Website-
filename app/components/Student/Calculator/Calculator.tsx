"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Calculator.module.css";
import arrowIcon from "../../../../public/assets/images/students/ion_arrow-forward.svg";
// import Image from "next/image";
import { Container, Col, Row, Image, Card } from "react-bootstrap";
import gbStyle from "../../common.module.css"
function LoanCalculator() {
  const [calculateValue, setCalculateValue] = useState(0);
  const svgRef = useRef<any>(null);
  const [inputAmount, setInputAmount] = useState(0);


  useEffect(() => {
    const amountTextElement = svgRef?.current?.contentDocument?.getElementById('loanAmountValue');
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
      {/* <div id="LonCalculator" className={styles.loanCalculatorSection}>
        <div className={styles.loanCalculator}>
          <div className={styles.details}>
            <button className={styles.btnDetails}>Calculator</button>
            <span className={styles.calDetailsLgTxt}>
              We do the heavy maths for you
            </span>
            <span className={styles.calDetailsSmTxt}>
              Quickly calculate how much you are able to access with our
              calculator. This doesn’t determine how much we give you
              eventually.
            </span>
          </div>
          <div className={styles.mainCalculator}>
            <div className={styles.calculatorCard}>
              <div className={styles.calHeader}>
                <div className={styles.headerTxt1}>
                  <span className={styles.headerTxt1}> Loan Calculator</span>
                </div>
                <div className={styles.headerTextSection}>
                  <span className={styles.headerText2}>
                    The calculated amount is an approximate. The exact terms of
                    the loan are determined individually.
                  </span>
                </div>
              </div>
              <div className={styles.calculatorContent}>
                <div className={styles.cal_optionsSection}>
                  <span className={styles.optTxt}>Choose an option</span>
                  <form action="">
                    <div className={styles.calRadioOption}>
                      <div className={styles.formGroup}>
                        <input
                          defaultChecked={true}
                          name="radioGroup"
                          className={styles.formControl}
                          type="radio"
                        />
                        <span className={styles.labelOption}>
                          I need a tuition loan
                        </span>
                      </div>
                      <div className={styles.formGroup}>
                        <input
                          name="radioGroup"
                          className={styles.formControl}
                          type="radio"
                        />
                        <span className={styles.labelOption}>
                          I am a pensioner
                        </span>
                      </div>
                    </div>
                  </form>
                  <div className={styles.earningOptions}>
                    <span className={styles.earningQ}>
                      How much do you make monthly?
                    </span>
                    <input
                      type="number"
                      onChange={(event) => onAmountChange(event.target.value)}
                      className={styles.answer}
                      placeholder="Enter amount"
                    ></input>
                  </div>
                  <div className={styles.CavailableAmount}>
                    <span className={styles.amountTxt}>
                      You can get a loan up to
                    </span>
                    <span className={styles.amountValue}>
                      ₦{calculateValue}
                    </span>
                    <div className={styles.getStartedBtn}>
                      <button className={styles.btnGetStarted}>
                        Get Started
                        <Image src={arrowIcon} alt="" />
                      </button>
                    </div>
                  </div>
                </div>
                  <div className={styles.svgIcon}>
                      <object
                      data="/assets/images/students/hero-pie-chart.svg"
                      type="image/svg+xml"
                      ref={svgRef}
                    >
                    </object>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      <Card className={gbStyle.greyContainer}>

        <Container>
          <Row>
            <Col xs={12} md={4}>
              <p className={`${gbStyle.titleChip} ${gbStyle.grey}`}>calculator</p>

              <h2>
                We do the heavy
                maths for you
              </h2>

              <p>
                Quickly calculate how much you are able to access with our calculator. This doesn’t determine how much we give you eventually.
              </p>
            </Col>

            <Col xs={12} md={8}>
              <Row>
                <Col xs={8}>
                  <div className={`${styles.calculatorContainer}`}>
                    <h6 className="text-center">Loan Calculator</h6>
                    <p className="text-center">The calculated amount is an approximate. The exact terms of the loan are determined individually.</p>
                  </div>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <p>Choose an option</p>
                </Col>
                <Col md={6}>
                  <Image src={'../../../../public/assets/images/students/eligibility-sectin-stroke.svg'}></Image>
                </Col>
              </Row>

            </Col>
          </Row>
        </Container>
      </Card>
    </>
  );
}

export default LoanCalculator;
