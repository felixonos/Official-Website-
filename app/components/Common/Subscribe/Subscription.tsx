import React from "react";
import styles from "./Subscribe.module.css";
import { Button, Col, Container, Form, InputGroup, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";

function Subscription() {
  return (
    <>
      <Container className={styles.neverMissUpdateSection}>
        <Row className="text-center justify-content-center">
          <Col xs={10} md={5}>
            <span className={`${styles.sectionTitle}`}>
              Become our PenPal today!
            </span>
          </Col>
        </Row>
        <Row className="text-center justify-content-center">
          <Col xs={11} md={4} className="mt-3">
            <h4 className={styles.smFontSize}>
              We want to write you about all the plans we have for you!
            </h4>
          </Col>
        </Row>
        <Row className="d-flex justify-content-center">
          <Col xs={11} md={12}>
            <div
              className={`d-flex justify-content-center  ${styles.mobileOnlyContainer}`}
            >
              <div className={`${styles.borderContainer} d-flex flex-row`}>
                <Form.Control
                  //  className={`${styles.inputControl} `}
                  aria-label="Recipient's username"
                  aria-describedby="basic-addon2"
                  placeholder="Enter your email address here"
                />
                <button
                  type="submit"
                  className={`${gbStyle.primaryButtonGradient} ${styles.buttonMobile} penButton justify-content-center ${styles.hideOnSmallScreen} d-none d-md-block d-xl-block d-xxl-block`}
                >
                  Subscribe
                </button>
              </div>
              <div
                className={`d-block d-xl-none d-xxl-none d-md-none d-lg-none ${styles.mobileOnlyContainer}`}
              >
                <button
                  type="submit"
                  className={`${gbStyle.primaryButtonGradient} ${styles.buttonMobile} form-control penButton justify-content-center`}
                >
                  Subscribe
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Subscription;
