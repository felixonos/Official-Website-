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
                <span className={styles.sectionTitle}>
                  Never miss an update from us!
                </span>
              </Col>
            </Row>
            <Row  className="text-center justify-content-center">
              <Col xs={10} md={4}>
              <span className={gbStyle.subtitleText}>
                Subscribe to our newsletter to get occasional emails from us about
                our new offerings.
              </span>
              </Col>
            </Row>
            <Row  className="text-center justify-content-center">
              <Col xs={10} md={5}>
              <InputGroup className="mb-3">
                <Form.Control
                  className={styles.inputControl}
                  placeholder="Enter your email address here"
                  aria-label="Recipient's username"
                  aria-describedby="basic-addon2"
                />
                <Button className={`${gbStyle.primaryButtonGradient} penButton`} variant="outline-secondary" id="button-addon2">
                  Button
                </Button>
              </InputGroup>
              </Col>
            </Row>
      </Container>
    </>
  );
}

export default Subscription;
