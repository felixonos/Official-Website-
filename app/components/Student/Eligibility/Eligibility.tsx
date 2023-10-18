"use client";
import React, { useRef } from "react";
import Image from "next/image";
import elibIcon1 from "../../../../public/assets/images/students/studentA1Icon.svg";
import elibIcon2 from "../../../../public/assets/images/students/studentA2Icon.svg";
import elibIcon3 from "../../../../public/assets/images/students/studentA3Icon.svg";
import eligStroke from "../../../../public/assets/images/students/eligibility-sectin-stroke.svg";
import certificate from "../../../../public/assets/images/students/studentCertificate.svg";
import tickIcon from "../../../../public/assets/images/students/studentListItemIcon.svg";
import styles from "./Eligibility.module.css";
import arrowIcon from "../../../../public/assets/images/students/studentArrow-forward.svg";
import { Col, Container, Row } from "react-bootstrap";

function Eligibility() {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <Container className={styles.eligibility}>
        <article>
          <div className={styles.eligiblitySection}>
            <button className={styles.eligBtn}>ELIGIBILITY</button>
            <span className={styles.eligTxt}>
              All you need to have to qualify for a loan. <br /> No{" "}
              <span className={styles.hiddeStyle}>hidden</span> fees.
              <Image src={eligStroke} alt="" className={styles.feeStroke} />
            </span>

            <span className={styles.headerBnIcons}>
              <Image src={elibIcon1} alt="" className={styles.icon1} />
              <Image src={elibIcon2} alt="" className={styles.icon2} />
              <Image src={elibIcon3} alt="" className={styles.icon3} />
            </span>
          </div>
        </article>
        <Row>
          <Col xs={12} md={6}>
            <div className={styles.eligibilityItemsSetion}>
              <div className={styles.listItemSection}>
                <div className={styles.sectionCheckHeader}>
                  <span className={styles.eligibilityCheckTxt}>
                    You qualify for a loan if you can provide these;
                  </span>
                </div>
                <div className={styles.sectionListItem}>
                  <ul className={styles.list}>
                    <span className={styles.listItems}>
                      <Image
                        className={styles.listTickIcon}
                        src={tickIcon}
                        alt=""
                      />
                      <li>Retirement Letter/Pension Certificate</li>
                    </span>
                    <span className={styles.listItems}>
                      <Image
                        className={styles.listTickIcon}
                        src={tickIcon}
                        alt=""
                      />{" "}
                      <li>Government Issued ID </li>
                    </span>
                    <span className={styles.listItems}>
                      <Image
                        className={styles.listTickIcon}
                        src={tickIcon}
                        alt=""
                      />
                      <li>Recent utility bill</li>
                    </span>
                    <span className={styles.listItems}>
                      <Image
                        className={styles.listTickIcon}
                        src={tickIcon}
                        alt=""
                      />
                      <li>Passport photograph</li>
                    </span>
                    <span className={styles.listItems}>
                      <Image
                        className={styles.listTickIcon}
                        src={tickIcon}
                        alt=""
                      />
                      <li>Most recent Bank statements (Last 6 Months)</li>
                    </span>
                    <span className={styles.listItems}>
                      <Image
                        className={styles.listTickIcon}
                        src={tickIcon}
                        alt=""
                      />
                      <li>
                        Valid ATM Card i.e not expiring soon and activated for
                        online use.
                      </li>
                    </span>
                  </ul>
                </div>
                <div className={styles.btnSection}>
                  <button type="submit" className={styles.btnApplyNow}>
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
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className={styles.certificateSection}>
              <Image
                src={certificate}
                alt=""
                className={styles.certificateImg}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Eligibility;
