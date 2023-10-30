/* eslint-disable react/no-unescaped-entities */
'use client'

import React from 'react'
import {Container, Row, Col, Card,} from 'react-bootstrap';
import waveIcon from "../../../../public/assets/images/students/studentWYCUWave.svg";
import commonStyle from '../../common.module.css'
import style from './WhyChooseUs.module.css'

import styles from "./WhyChooseUs.module.css";

interface Step {
  title: string;
  text: string;
  image: string;
}

interface WhyChooseUsProps {
  cardData: Step[];
}


const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ cardData}) => {
  return (
    <>
      <Container className={styles.mainContent}>
        <Row className={styles.rowMarginbottom}>
            <Col xs={11} className="text-center w-100 position-relative">
                <div className="d-flex justify-content-end position-relative">
                  <img className="position-absolute top-5" src="/assets/images/students/studentWYCUWave.svg" alt="" />
                 </div>
                <div className={`${commonStyle.titleChip} ${commonStyle.green}`}>WHY CHOOSE US?</div>
                
                 <img src="/assets/images/students/studentShape.svg" alt="Burst Icon" className={`mb-3 position-absolute ${style.starSize}`} />
                <Row className="d-flex text-center justify-content-center">
                  <Col xs={12} md={8}>
                  <h2 className={`${styles.whyChooseUs} mt-4`}>
                    Here's why we are the ultimate choice for <span className={`${styles.stroke} ${commonStyle.strokeColor}`}>affordable</span> tuition loans
                   </h2>
                  </Col>
                </Row>
            </Col>
            <Col>
            </Col>
        </Row>

        {/* <Row className="justify-content-center  gap-4">
          <Col md={5} xs={12} className="mb-md-4 flex-grow-1">
            <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
              <div role="img" className="mb-3" aria-label="pension"><img className={styles.cardImg} src="/assets/images/students/studentStep1.svg" alt="" /></div> 
               Student loans tailored to your needs</Card.Title>
                <Card.Text>
                We have the right loans to accommodate your tuition fees against your monthly income. Our loan calculator shows you your eligibility to apply and the duration of your repayment.
                </Card.Text>
              </Card.Body>
             </Card>
        </Col>
         <Col md={5} xs={12} className="mb-4 flex-grow-1">
          <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
            <Card.Body className="p-3 p-md-4">
              <Card.Title className="mb-2">
                <div role="img" className="mb-3" aria-label="no collateral"><img className={styles.cardImg} src="/assets/images/students/studentStep2.svg" alt="" /></div>
                 No Collateral</Card.Title>
              <Card.Text>
                Applying for a loan at a bank mostly requires that you provide collateral but with us, it's not the case. All we need is your bank statement and a few documents.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        </Row> */}

       <Row className="justify-content-center gap-4">
        {cardData.slice(0, 2).map((card, index) => (
          <Col key={index} md={5} xs={12} className="mb-4 flex-grow-1">
            <Card className={`${styles.cardEffect} h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div role="img" className="mb-3" aria-label={card.title.toLowerCase()}>
                    <img className={styles.cardImg} src={card.image} alt="" />
                  </div>
                  {card.title}
                </Card.Title>
                <Card.Text>{card.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* <Row className="justify-content-center gap-4">
          <Col md={5} xs={12} className="mb-md-4 flex-grow-1">
            <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div role="img" className="mb-3" aria-label="low rates"><img className={styles.cardImg} src="/assets/images/students/studentStep3.svg" alt="" /></div>
                  Low Interest Rates</Card.Title>
                <Card.Text>
                 Our monthly interest rates go as low as 2.5% with no extra charges. Interest rates like these are hard to come by these days.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={5} xs={12} className="mb-4 flex-grow-1">
            <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div role="img" className="mb-3" aria-label="customer support"><img className={styles.cardImg} src="/assets/images/students/studentStep4.svg" alt="" /></div>
                   Customer Support</Card.Title>
                <Card.Text>
                  Our team of customer service experts are readily available 24/7 to answer your questions and to guide you when and where necessary.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
      </Row> */}
       <Row className="justify-content-center gap-4">
        {cardData.slice(2, 4).map((card, index) => (
          <Col key={index} md={5} xs={12} className="mb-4 flex-grow-1">
            <Card className={`${styles.cardEffect} h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div role="img" className="mb-3" aria-label={card.title.toLowerCase()}>
                    <img className={styles.cardImg} src={card.image} alt="" />
                  </div>
                  {card.title}
                </Card.Title>
                <Card.Text>{card.text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* <Row className="justify-content-center gap-4">
        <Col className="col-12 col-md-6">
          <Card className={`${styles.cardEffect} rounded-4 border-0`}>
            <Card.Body className="p-3 p-md-4">
              <Card.Title className="mb-2">
                <div role="img" className="mb-3" aria-label="care"><img className={styles.cardImg} src="/assets/images/students/studentStep5.svg" alt="" /></div> 
                We truly care about you</Card.Title>
              <Card.Text>
                It's more than the loan, it's about being there for you when you need us the most through our value-added services we aim to enrich lives.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row> */}

      <Row className="justify-content-center gap-4">
        <Col className="col-12 col-md-6">
          <Card className={`${styles.cardEffect}  rounded-4 border-0`}>
            <Card.Body className="p-3 p-md-4">
              <Card.Title className="mb-2">
                <div role="img" className="mb-3" aria-label="we truly care about you">
                  <img className={styles.cardImg} src={cardData[4].image} alt="" />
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

  )
}

export default WhyChooseUs