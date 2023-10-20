'use client'

import React from 'react'
import {Container, Row, Col, Card,} from 'react-bootstrap';
import shape from "../../../../public/assets/images/students/studentShape.svg";
import stroke from "../../../../public/assets/images/students/studentAffordabelStroke.svg";
import studenCard1 from "../../../../public/assets/images/students/studentStep1.svg";
import studenCard2 from "../../../../public/assets/images/students/studentStep2.svg";
import studenCard3 from "../../../../public/assets/images/students/studentStep3.svg";
import studenCard4 from "../../../../public/assets/images/students/studentStep4.svg";
import studenCard5 from "../../../../public/assets/images/students/studentStep4.svg";
import waveIcon from "../../../../public/assets/images/students/studentWYCUWave.svg";

import Image from "next/image";
import styles from "./WhyChooseUs.module.css";

function WhyChooseUs() {
  return (
    <>
      <Container>
        <Row className="justify-content-center">
          <div className={styles.fsIcons}>
              <Image className={styles.fsIcon} src={shape} alt="" />
          </div>
          <div className={styles.chooseUsHeader}>
            <div className={styles.headerIcon}><Image className={styles.waveIconSvg} src={waveIcon} alt="" /></div>
              <button className={styles.chooseUsBtn}>WHY CHOOSE US?</button>
              <span className={styles.chooseuUsTxt}>
              Here’s why we are the ultimate choice for <span className={styles.affordableStyle}>affordable</span> pension loans
              <Image  className={styles.strokeIcon} src={stroke} alt="" />
              </span>
          </div>
        </Row>
      </Container>
       <Container>
        <Row className="justify-content-center gap-4">
          <Col md={5} xs={12} className="mb-md-4 flex-grow-1">
            <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
              <div role="img" className="mb-3" aria-label="pension"><Image className={styles.cardImg} src={studenCard1} alt="" /></div> 
                Loans as per your pension</Card.Title>
                <Card.Text>
                  At Penaid, we have the right loan to suit your monthly pension. Our loan calculator shows you your eligibility to apply and the duration of your repayment.
                </Card.Text>
              </Card.Body>
             </Card>
        </Col>
         <Col md={5} xs={12} className="mb-4 flex-grow-1">
          <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
            <Card.Body className="p-3 p-md-4">
              <Card.Title className="mb-2">
                <div role="img" className="mb-3" aria-label="no collateral"><Image className={styles.cardImg} src={studenCard2} alt="" /></div>
                 No Collateral</Card.Title>
              <Card.Text>
                Applying for a loan at a bank mostly requires that you provide collateral but with us, it's not the case. All we need is your bank statement and a few documents.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        </Row>

      <Row className="justify-content-center gap-4">
          <Col md={5} xs={12} className="mb-md-4 flex-grow-1">
            <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div role="img" className="mb-3" aria-label="low rates"><Image className={styles.cardImg} src={studenCard3} alt="" /></div>
                  Low-interest rates</Card.Title>
                <Card.Text>
                  Penaid monthly interest rates go as low as 4% with no extra charges. Interest rates like these are hard to come by these days.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={5} xs={12} className="mb-4 flex-grow-1">
            <Card className={`${styles.cardEffect}  h-100 rounded-4 border-0`}>
              <Card.Body className="p-3 p-md-4">
                <Card.Title className="mb-2">
                  <div role="img" className="mb-3" aria-label="customer support"><Image className={styles.cardImg} src={studenCard4} alt="" /></div>
                   Customer Support</Card.Title>
                <Card.Text>
                  Our team of customer service experts are readily available 24/7 to answer your questions and to guide you when and where necessary.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
      </Row>
      <Row className="justify-content-center gap-4">
        <Col className="col-12 col-md-6">
          <Card className={`${styles.cardEffect} rounded-4 border-0`}>
            <Card.Body className="p-3 p-md-4">
              <Card.Title className="mb-2">
                <div role="img" className="mb-3" aria-label="care"><Image className={styles.cardImg} src={studenCard5} alt="" /></div> 
                We truly care about you</Card.Title>
              <Card.Text>
                It's more than the loan, it's about being there for you when you need us the most through our value-added services we aim to enrich lives.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

    </Container>
    </>
   
  )
}

export default WhyChooseUs