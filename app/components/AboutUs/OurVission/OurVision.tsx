import React from "react";
import styles from "./OurVision.module.css";
import wave from "../../../../public/assets/images/aboutus/aboutusImg8.svg";
import { Col, Row } from "react-bootstrap";

function OurVision() {
  return (
    <>
       <Row className="text-center justify-content-center mt-5">
        <Col xs={12} md={10} className="mt-md-5 mb-5 mb-md-5 pt-md-5 pb-md-5">
          <h1 className={`${styles.ourVisionTxtPart}`}>
            We are building a platform that makes it easy for pensioners and
            academicians to find affordable loans.
          </h1>
        </Col>
       </Row>
      <Row>
        <Col xs={6} md={8} className="flex-grow-1 h-100">
          <img src="/assets/images/aboutus/aboutusImg8.svg" style={{
            width: '100%',
            height: '100%'
          }} alt="" />
        </Col>
      </Row>
    </>
        
  );
}

export default OurVision;
