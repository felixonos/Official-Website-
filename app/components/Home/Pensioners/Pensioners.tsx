/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import { Card, ListGroup } from "react-bootstrap";
import { Col, Container, Row } from "react-bootstrap";
import style from "./PensionersNew.module.css";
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
  gap: "18px",
};

const Pensioners = () => {
  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Container style={{ marginTop: "115px" }}>
      <Row
        className={`${style.header}  d-flex flex-column align-items-center justify-content-center mt-4`}
      >
        <Row>
          <Col
            xs={10}
            md={11}
            className="d-flex justify-content-end top-3 position-absolute"
          >
            <img
              src="/assets/images/common/SmallPensionStar.svg"
              alt="small star"
              loading="lazy"
              className={style.d6}
            />
          </Col>
        </Row>

        <Col xs={12} className="text-center">
          <p className={`${gbStyle.titleChip} ${gbStyle.green} `}>PADI</p>
        </Col>

        <Row className="mt-4 d-flex justify-content-center">
          {/* <Col xs={2} md={1} className={`${style.r3} d-flex justify-content-start top-5`}>
        <img src="/assets/images/common/pensionStar.svg" alt=""  className={style.imgStar} />
        </Col> */}
          {/* <div className='d-flex justify-content-center'> */}

          <Col
            xs={12}
            md={6}
            className="text-center d-flex justify-content-center"
          >
            <h2 className={style.h2head}>
              Choose <em className={style.padi}>Padi</em> for an Empowered
              Retirement Journey
            </h2>
          </Col>

          {/* </div> */}
        </Row>

        <Col xs={12} className="text-center d-flex justify-content-center">
          <h6 className={style.getStart}>Get Started Now</h6>
        </Col>
      </Row>

      {/* container to text and image */}
      <Row className="justify-content-between gap-2">
        <Col
          xs={12}
          md={5}
          className={`${gbStyle.listContainer} ${gbStyle.listContent}`}
        >
          <h3 className={style.h3head}>
            Access affordable pension loans with ease 👌🏽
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
                No collateral required whatsoever
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              {" "}
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="circle"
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
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="A3"
                loading="lazy"
              />
              <h6 className={style.h6list}>
                Check your repayment balance with USSD
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt="A3"
                loading="lazy"
              />
              <h6 className={style.h6list}>Build up your credit-worthiness.</h6>
            </ListGroup.Item>
          </ListGroup>

          <div
            className={`${style.btnlayer} d-flex justify-content-start  mt-1`}
          >
            <button
              className={`${gbStyle.primaryButtonGradient} ${style.penBtn} penButton`}
              onClick={scrollToLoanCalculator}
            >
              Get a Loaddn in less than 5 minutes
            </button>
            <a
              className={`${style.learn} text-center align-self-center`}
              style={{ color: "#3B8751", textDecoration: "none" }}
              onClick={scrollToLoanCalculator}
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
          <Card style={{ border: "none" }}>
            <div>
              <img
                src="/assets/images/common/pensionAward.svg"
                alt="pensionAward"
                style={{
                  width: "100%",
                }}
                loading="lazy"
              />
            </div>

            <Row className="d-flex gap-2">
              <Col xs={5} md={5} className="flex-grow-1">
                <img
                  src="/assets/images/common/loanDisbursed.svg"
                  alt="loan-disbursed"
                  style={{
                    width: "100%",
                  }}
                  loading="lazy"
                />
              </Col>

              <Col xs={5} md={5} className="flex-grow-1">
                <img
                  src="/assets/images/common/HappyBeneficiary.svg"
                  alt="beneficiary"
                  style={{
                    width: "100%",
                  }}
                  loading="lazy"
                />
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Pensioners;
