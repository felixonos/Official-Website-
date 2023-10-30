import React from 'react';
import styles from "./OurMission.module.css";
import { Col, Container, Row } from 'react-bootstrap';
import gbStyle from "../../common.module.css";

function OurMission() {
  return (
    <>
    <Container>
            <Row className="d-flex text-center mt-5 pt-5 justify-content-center">
                <Col xs={6} md={2}>
                    <span className={`${gbStyle.titleChipSmall} ${styles.customStyle} justify-content-center`}>OUR MISSION</span>
                </Col>
            </Row>
            <Row className="d-flex text-center justify-content-center">
                 <Col xs={12} md={8}>
                    <h2 className={`${styles.headerTxt} mt-3 mb-2`}>Where we are going</h2>
                </Col>
            </Row>
            <Row className="text-center mt-md-5 mb-md-5   pb-5 justify-content-center">
                <Col xs={12} md={6} className="d-flex mt-4 mt-md-0 justify-content-center gap-4">
                    <img src="/assets/images/aboutus/aboutusIcon1.svg" alt=""/>
                    <img src="/assets/images/aboutus/aboutusIcon2.svg" alt=""/>
                    <img src="/assets/images/aboutus/aboutusIcon3.svg" alt=""/>
                </Col>
            </Row>
            <Row>
                <Col xs={12} md={6} className="mt-4">
                     <h3 className={`${styles.smallScreenFont} mt-md-5`}>
                        We hope to become the most impactful specialist consumer
                        lender in West Africa by providing best-in-class products and services
                        to underserved segments of the economy via direct retail lending and strategic partnerships
                    </h3>
                </Col>
                <Col xs={12} md={6} className="mt-4">
                    <img src="/assets/images/aboutus/aboutusImg3.svg" style={{
                        width: '100%',
                        height:'100%'
                    }} className={styles.contentImg} alt=""/>
                </Col>
            </Row>
            <Row className="text-center mt-md-5 mb-md-5 pt-5 pb-5 justify-content-center">
                <Col xs={12} md={6} className="d-flex justify-content-center gap-4">
                    <img src="/assets/images/aboutus/aboutusIcon1.svg" alt=""/>
                    <img src="/assets/images/aboutus/aboutusIcon2.svg" alt=""/>
                    <img src="/assets/images/aboutus/aboutusIcon3.svg" alt=""/>
                </Col>
            </Row>
              <Row>
                <Col xs={12} md={6} className="d-flex text-start order-2 mt-5 mt-md-0 order-md-1">
                    <img src="/assets/images/aboutus/aboutusImg4.svg" style={{
                        width: '100%',
                    }}  className="text-start" alt=""/>
                </Col>
                <Col xs={12} md={6} className="order-1 order-md-2">
                     <h3 className={`${styles.smallScreenFont} mt-md-5 pt-md-5`}>
                        We aim to provide tangible support to pensioners,
                        students and underserved communities in Nigeria, Africa and other continents.
                    </h3>
                </Col>
              </Row>
    </Container>
    </>
  )
}

export default OurMission