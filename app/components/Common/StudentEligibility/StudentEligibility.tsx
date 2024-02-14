/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import style from "./StudentEligibilityNew.module.css";
import { Button, ListGroup } from "react-bootstrap";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import gbStyle from "../../common.module.css";

const listGroupStyle = {
  gap: "18px",
};

const listGroupItemStyle = {
  borderBottom: "none",
  background: "none ",
  justifycontent: "flex-start",
  alignitems: "center",
  gap: "8px",
  display: "flex",
  padding: "0px",
};

const PentionerEligibility = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Container style={{ marginTop: "115px" }}>
      <Row
        className={`${style.greenStudent} d-flex flex-column align-items-center justify-content-center mt-4`}
      >
        <Col xs={12} md={1} className="text-center">
          <p className={`${gbStyle.titleChip} ${gbStyle.grey}`}>ELIGIBILITY</p>
        </Col>

        <Col xs={12} md={11} className="text-center mt-4 mb-4">
          <h2 className={style.h2header}>
            All you need to have to qualify for a loan. <br /> No{" "}
            <em className={`${style.hid} typeTwo`}> hidden</em> fees.
          </h2>
        </Col>

        <Col className="d-flex justify-content-center">
          <img
            src="/assets/images/common/threeStars.svg"
            alt="A1"
            loading="lazy"
            className={style.imgSize}
          />
        </Col>
      </Row>

      <Row>
        <Col xs={12} md={5} className={gbStyle.listContainer}>
          <h3 className={style.h3head}>
            You qualify for a loan if you can provide these;
          </h3>

          <ListGroup variant="flush" style={listGroupStyle}>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="circle"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                6 months bank statement of Sponsor
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              {" "}
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="solid circle"
                loading="lazy"
              />
              <h6 className={style.h6list}>Proof of Admission for student </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="tick circle"
                loading="lazy"
              />

              <h6 className={style.h6list}>Valid ID Card of Sponsor</h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="solid"
                loading="lazy"
              />
              <h6 className={style.h6list}>Proof of Address of Sponsor</h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="circle"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                School fees bill / Invoice in students name
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="circle"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                Proof of Activated Remita by Sponsor
              </h6>
            </ListGroup.Item>
          </ListGroup>

          <div
            className={`${style.btnlayer} d-flex justify-content-start  mt-1`}
          >
            <Button
              className={`${gbStyle.primaryButtonGradient} penButton`}
              onClick={scrollToLoanCalculator}
            >
              Get a Loan in less than 5 minutes
            </Button>
            <a
              onClick={scrollToLoanCalculator}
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

        <Col xs={12} md={5} className="flex-grow-1">
          <img
            src="/assets/images/common/PensionEligibilityImage.svg"
            style={{
              width: "100%",
            }}
            alt="responsibility"
            loading="lazy"
          />
        </Col>
      </Row>
    </Container>
  );
};

export default PentionerEligibility;
