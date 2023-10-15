"use client";
import React, { useEffect, useState } from "react";
import styles from "./Calculator.module.css";
import arrowIcon from "../../../../public/assets/images/students/ion_arrow-forward.svg";
import pichart from "../../../../public/assets/images/students/hero-pie-chart.svg";
import Image from "next/image";

function LoanCalculator() {
  const [calculateValue, setCalculateValue] = useState(0);
  const [svgContent, setSvgContent] = useState(pichart);
  

  const onAmountChange = (value: any) => {
    const numericValue = parseFloat(value);
    const loanAmount = numericValue * 4;
    if (!isNaN(loanAmount)) {
      const formattedValue: any = loanAmount.toLocaleString();
      setCalculateValue(formattedValue);
    } else {
      setCalculateValue(value);
    }
  };
  useEffect(() => {
     if (typeof svgContent === "string") {
      console.log("inside use effect",calculateValue);
    const updatedSvgContent = svgContent.replace("₦50000", `₦${calculateValue}`);
    console.log("updatedSvgContent",updatedSvgContent);
    
    setSvgContent(updatedSvgContent);
  }
  }, [calculateValue]);
  return (
    <>
      <div className={styles.loanCalculatorSection}>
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
                      <Image 
                      className={styles.svgIconImg} src={svgContent}  alt="" />
                      
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LoanCalculator;
