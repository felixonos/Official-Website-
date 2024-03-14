import React from "react";
import styles from "./styles.module.css";
import { Col, Container, Form, Row } from "react-bootstrap";

function Subscription() {
  return (
    <Container className={`container2 ${styles.neverMissUpdateSection}`}>
      <Row className="text-center justify-content-center">
        <Col xs={10} md={5} lg={6}>
          <h2 className={`${styles.sectionTitle}`}>Become our PenPal today!</h2>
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
                aria-label="Recipient's username"
                className={styles.input}
                aria-describedby="basic-addon2"
                placeholder="Enter your email address here"
              />
              <button
                type="submit"
                className={`penaid-gradient-2 ${styles.hideOnSmallScreen}`}
              >
                Subscribe
              </button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Subscription;
