"use client";
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import badgeStyle from "../../Home/PensionVideoScreen/PensionVideoNew.module.css";
import gbStyle from "../../common.module.css";
import styles from "./PensionerHero.module.css";
import { useRouter } from "next/navigation";

const PensionerHero = () => {
  const route = useRouter();
  // const scrollToLoanCalculator = () => {
  //   // const loanCalculatorElement = document.getElementById("LonCalculator");
  //   // if (loanCalculatorElement) {
  //   //   loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
  //   // }
  // };

  const goToContact = () => {
    route.push("/contact");
  };
  const goToPadi = () => {
    window.open(`${process.env.NEXT_PUBLIC_PADI_B2C_WEBSITE}registration/get-started`);
  };

  return (
    <section className={styles.heroWrapper}>
      <div className="container2">
        <Row className={styles.wrapperCont}>
          <Col xs={12} md={5} className={styles.containerLeft}>
            <Col xs={12} md={11}>
              <img
                src="/assets/images/pensioners/newpadiLogo.png"
                alt=""
                style={{ width: "20%" }}
              />
              <h1 className={`text-start ${styles.fontProps}`}>
                A friend to all Pensioners
              </h1>
            </Col>
            <p className={`${styles.pWidth}`}>
              Get quick loans from ₦100,000 to ₦1,000,000
            </p>

            <div>
              <button className={`${styles.widthBtn}`} onClick={goToPadi}>
                Get Started
              </button>
            </div>
          </Col>

          <Col xs={12} md={6} className="position-relative p-0">
            {/* <div className={styles.imageContainer}></div>
             */}
            <img
              src="/assets/images/pensioners/penGraphics.png"
              alt=""
              style={{ width: "100%" }}
            />
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default PensionerHero;
