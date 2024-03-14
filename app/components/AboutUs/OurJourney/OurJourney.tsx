import React from "react";
import styles from "./OurJourney.module.css";
import { Card, Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";
function OurJourney() {
  return (
    <>
      <Container>
        <Row className="mt-5">
          <Col className="d-flex justify-content-center" xs={12} md={5}>
            <img src="/assets/images/aboutus/Icon1.svg" alt="" />
          </Col>

          <Col xs={12} md={10} className="d-flex justify-content-end">
            <img src="/assets/images/aboutus/Icon2.svg" alt="" />
          </Col>
        </Row>

        <Row className="mt-5">
          <Col xs={12} md={4} className="mb-4 mt-3">
            <span className={`${gbStyle.titleChip} ${gbStyle.orangeHeader} `}>
              OUR JOURNEY
            </span>
          </Col>
        </Row>
        <Row>
          <Col xs={12} md={12} className="mb-3">
            <span
              className={`${gbStyle.h1LightWeight} ${styles.smallScreenFont}`}
            >
              Since 2018, our mission has been to actively seek out underserved
              communities and provide them with social and economic safety nets.
            </span>
          </Col>
        </Row>
        <Row>
          <Col xs={12} md={8} className={`${styles.desSmallFont} mb-5`}>
            <span className={styles.descriptionFont}>
              We do this by providing free medical checkups, financial, business
              and health seminars as well as small loans of up to N1,000,000.
            </span>
          </Col>
        </Row>
        <div className="container2">
          <div className={styles.videoWrapper}>
            <div className={styles.videoBox}>
              <div className={styles.videoBoxInner}>
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube-nocookie.com/embed/9YIFYV0EjMw?si=JFp_E2C6MiSJDkBU&amp;controls=0"
                  title="THE UNUSUAL - The Penaid Story"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen={true}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
        {/* <Row className="justify-content-center gap-4">
          <Col xs={12} md={3} className="flex-grow-1">
            <Card className="rounded-5">
              <Card.Img
                variant="top"
                className="rounded-5"
                src="/assets/images/aboutus/aboutUsImg1.svg"
              />
            </Card>
          </Col>

          <Col xs={12} md={3} className="flex-grow-1">
            <Card className="rounded-5">
              <Card.Img
                variant="top"
                className="rounded-5"
                src="/assets/images/aboutus/aboutUsImg2.svg"
              />
            </Card>
          </Col>
        </Row> */}
      </Container>
    </>
  );
}

export default OurJourney;
