import React from "react";
import styles from "./Subscribe.module.css";
import { Button, Col, Container, Form, InputGroup, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";

function Subscription() {
  return (
    <>
      <Container className={styles.neverMissUpdateSection}>
            <Row className="text-center justify-content-center mt-5">
              <Col xs={10} md={5}>
                <span className={`${styles.sectionTitle}`}>
                  Never miss an update from us!
                </span>
              </Col>
            </Row>
            <Row  className="text-center justify-content-center">
              <Col xs={10} md={4} className="mt-3">
              <span className={`${gbStyle.subtitleText} ${styles.smFontSize}`}>
                Subscribe to our newsletter to get occasional emails from us about
                our new offerings.
              </span>
              </Col>
            </Row>
            {/* <div className="d-flex container mt-5 text-center justify-content-center"> */}
                <Row className="text-center justify-content-center">
                  <Col xs={12} md={5}  className="d-flex text-center justify-content-center">
                       <InputGroup className="mb-5 mt-2">
                          <Form.Control
                           className={`${styles.inputControl} mt-2`}
                            aria-label="Recipient's username"
                            aria-describedby="basic-addon2"
                            placeholder="Enter your email address here"
                          />
                          <Button type="submit" className={`${gbStyle.primaryButtonGradient} ${styles.buttonMobile} penButton justify-content-center mt-1`}>
                              Subscribe
                          </Button>
                      </InputGroup> 
                  </Col>
                </Row>
<<<<<<< HEAD:app/components/Common/Subscribe/Subscription.tsx
            {/* /* </div> */}
            
=======
            </div>

>>>>>>> 1fcad7588a10913b8fe0ce9aad920631b7bddf25:app/components/Student/Subscribe/Subscription.tsx
      </Container>
    </>
  );
}

export default Subscription;
