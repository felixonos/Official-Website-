"use client";
import React from "react";
import { Container, Card, ListGroup, Row, Col } from "react-bootstrap";
import style from "./PensionLoanRequirement.module.css";
import gbStyle from "../../common.module.css";
const listGroupItemStyle = {
  borderBottom: "none",
  background: "none ",
  justifycontent: "flex-start",
  alignitems: "center",
  gap: "8px",
  display: "flex",
  padding: "0px",
};

const listGroupStyle = {
  gap: "24px",
};

const PensionLoanRequirement = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Container className="mt-5">
      <Row className="Justify-content-between gap-2">
        <Col xs={12} md={5} className="flex-grow-1">
          <Card style={{ border: "none" }}>
            <div>
              <img
                src="/assets/images/pensioners/pensioner-woman.svg"
                alt="pension woman"
                loading="lazy"
                style={{ width: "100%" }}
              />
            </div>
          </Card>
        </Col>

        <Col
          xs={12}
          md={5}
          className={`${gbStyle.listContainer} ${gbStyle.listContent} px-0 bg-transparent`}
        >
          <h3 className={`${style.textWidth60} textWidth60`}>
            Access pension loans with ease
          </h3>

          <ListGroup variant="flush" style={listGroupStyle}>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="A3"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                No collateral required whatsoever
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              {" "}
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="A3"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                Amazing support staff ready to answer all of your questions
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="A3"
                loading="lazy"
              />

              <h6 className={style.h6list}>
                Smooth and without unnecessary stress
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="A3"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                Sign-up to credit alert takes only 7 working days
              </h6>
            </ListGroup.Item>
          </ListGroup>
          <div
            className={`d-flex justify-content-start gap-3 mt-4 ${style.flexVertical}`}
          >
            <button
              className={`${gbStyle.buttonProp}`}
              onClick={scrollToLoanCalculator}
            >
              Get a Loan in less than 5 minutes
            </button>
            <a
              onClick={scrollToLoanCalculator}
              className={`text-center align-self-center textColor1 ${style.learnMore}`}
            >
              Learn More
              <img
                src="/assets/images/common/green-arrow-forward.svg"
                style={{ paddingLeft: "6px" }}
                alt="green arrow"
                loading="lazy"
              />
            </a>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default PensionLoanRequirement;
