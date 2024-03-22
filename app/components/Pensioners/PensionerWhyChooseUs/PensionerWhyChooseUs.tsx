/* eslint-disable react/no-unescaped-entities */
"use client";

import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import waveIcon from "../../../../public/assets/images/students/studentWYCUWave.svg";
import commonStyle from "../../common.module.css";

import styles from "./PensionerWhyChooseUs.module.css";

interface Step {
  title: string;
  text: string;
  image: string;
}

interface WhyChooseUsProps {
  cardData: Step[];
}

const PensionerWhyChooseUs: React.FC<WhyChooseUsProps> = ({ cardData }) => {
  return (
    <>
      <Container className={styles.mainContent}>
        <Row className={styles.rowMarginbottom}>
          <Col xs={11} className="text-center w-100 position-relative">
            <div className="d-flex justify-content-end position-relative">
              <img
                className="position-absolute top-5"
                src="/assets/images/students/studentWYCUWave.svg"
                alt="wave"
                loading="lazy"
              />
            </div>
            <div
              className={`${commonStyle.titleChip} ${commonStyle.green} ${commonStyle.chooseUsChip}`}
            >
              <span className={`${commonStyle.chooseUsChip}`}>
                WHY CHOOSE US?
              </span>
            </div>

            <img
              src="/assets/images/pensioners/ShapeStar.png"
              alt="Burst Icon"
              className={`mb-3 position-absolute ${styles.starSize}`}
              loading="lazy"
            />
            <Row className="d-flex text-center justify-content-center">
              <Col xs={12} md={8}>
                <h2 className={`${styles.whyChooseUs} mt-4`}>
                  Here's why we are the ultimate choice for{" "}
                  <span className={`${styles.stroke} ${styles.greenColor}`}>
                    affordable
                  </span>{" "}
                  loans to pensioners
                </h2>
              </Col>
            </Row>
          </Col>
          <Col></Col>
        </Row>

        <Row className="justify-content-center gap-4">
          {cardData.slice(0, 2).map((card, index) => (
            <Col key={index} md={5} xs={12} className="mb-4 flex-grow-1">
              <Card className={`${styles.cardEffect} h-100 rounded-4 border-0`}>
                <Card.Body className="p-3 p-md-4">
                  <Card.Title className="mb-2">
                    <div
                      role="img"
                      className="mb-3"
                      aria-label={card.title.toLowerCase()}
                    >
                      <img
                        className={styles.cardImg}
                        src={card.image}
                        alt="card"
                        loading="lazy"
                      />
                    </div>
                    {card.title}
                  </Card.Title>
                  <Card.Text>{card.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="justify-content-center gap-4">
          {cardData.slice(2, 4).map((card, index) => (
            <Col key={index} md={5} xs={12} className="mb-4 flex-grow-1">
              <Card className={`${styles.cardEffect} h-100 rounded-4 border-0`}>
                <Card.Body className="p-3 p-md-4">
                  <Card.Title className="mb-2">
                    <div
                      role="img"
                      className="mb-3"
                      aria-label={card.title.toLowerCase()}
                    >
                      <img
                        className={styles.cardImg}
                        src={card.image}
                        alt="card"
                        loading="lazy"
                      />
                    </div>
                    {card.title}
                  </Card.Title>
                  <Card.Text>{card.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="justify-content-center gap-4">
          <Col className="col-12 col-md-6">
            <Card className={`${styles.cardEffect}  rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div
                    role="img"
                    className="mb-3"
                    aria-label="we truly care about you"
                  >
                    <img
                      className={styles.cardImg}
                      src={cardData[4].image}
                      alt="card"
                      loading="lazy"
                    />
                  </div>
                  {cardData[4].title}
                </Card.Title>
                <Card.Text>{cardData[4].text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default PensionerWhyChooseUs;
