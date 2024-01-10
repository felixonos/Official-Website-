import React from "react";
import styles from "./OurVision.module.css";
import wave from "../../../../public/assets/images/aboutus/aboutusImg8.svg";
import { Col, Row } from "react-bootstrap";

function OurVision() {
  return (
    <>
      <Col
        className={`${styles.textSection} d-flex text-center justify-content-center`}
      >
        <Col
          xs={12}
          md={10}
          className="d-flex text-center justify-content-center"
        >
          <h1 className={`${styles.ourVisionTxtPart}`}>
            We are building a platform that makes it easy for pensioners and
            academicians to find affordable loans.
          </h1>
        </Col>
      </Col>
      <Row className={styles.itemSection}>
        <Row
          className={`${styles.secondSection} d-flex text-center justify-content-center`}
        >
          <Col className={styles.Icon}>
            <img src="/assets/images/aboutus/gbgIcon.svg" alt="" />
          </Col>
          <Col xs={5} md={2}>
            <span className={`${styles.headingTxt} justify-content-center`}>
              OUR VISION
            </span>
          </Col>
          <Col
            xs={8}
            md={8}
            className="d-flex text-center justify-content-center"
          >
            <span className={styles.descriptionTxt}>
              Our vision is to become the largest specialist finance company in
              Africa - delivering customised products and services to specific
              communities.
            </span>
          </Col>
        </Row>
      </Row>
    </>
  );
}

export default OurVision;
