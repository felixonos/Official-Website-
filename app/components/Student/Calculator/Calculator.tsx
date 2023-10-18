"use client";
import React, { useEffect, useRef, useState } from "react";
import styles from "./Calculator.module.css";
import arrowIcon from "../../../../public/assets/images/students/ion_arrow-forward.svg";
import Image from "next/image";
import { Button, Form } from "react-bootstrap";
import { Container, Col, Row, } from "react-bootstrap";
import gbStyle from "../../common.module.css"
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
          <Col xs={12}  md={6}>
            <div className={styles.details}>
              <button className={styles.btnDetails}>Calculator</button>
              <h1 className={`${styles.calDetailsLgTxt} text-md` }>
                We do the heavy maths for you
              </h1>
              <span className={`${styles.calDetailsSmTxt} text-md`}>
                Quickly calculate how much you are able to access with our
                calculator. This doesn’t determine how much we give you
                eventually.
              </span>
            </div>
          </Col>
          <Col xs={12}  md={6}>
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
              <Row>
                  <div className={styles.calHeader}>
                    <div className={styles.headerTxt1}>
                      <span className={styles.headerTxt1}>
                        {" "}
                        Loan Calculator
                      </span>
                    </div>
                    <div className={styles.headerTextSection}>
                      <span className={`${styles.headerText2} text-md`}>
                        The calculated amount is an approximate. The exact terms
                        of the loan are determined individually.
                      </span>
                    </div>
                  </div>
              </Row>

              <Row>
                  <Col xs={6} md={6}>
                    <div className={styles.cal_optionsSection}>
                      <span className={`${styles.optTxt} text-md`}>Choose an option</span>
                      <form action="">
                        <div className={styles.calRadioOption}>
                          <div className={styles.formGroup}>
                            <input
                              defaultChecked={true}
                              name="radioGroup"
                              className={styles.formControl}
                              type="radio"
                            />
                            <span className={`${styles.labelOption} text-md`}>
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
                        <span className={`${styles.earningQ} text-md`}>
                          How much do you make monthly?
                        </span>
                        <input
                          type="number"
                          onChange={(event) =>
                            onAmountChange(event.target.value)
                          }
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
                  </Col>
                  <Col xs={6} md={6}>
                    <div className={styles.svgIcon}>
                      <object
                        data="/assets/images/students/hero-pie-chart.svg"
                        type="image/svg+xml"
                        ref={svgRef}
                        className="img-fluid"
                      ></object>
                    </div>
                  </Col>
              </Row>
            </div>
          </Col>
        </Row>
          </div>
        </div>
      </div> */}
      </Col>
      </Row>
    </>
  );
}

export default LoanCalculator;
