import React from "react";
import styles from "./Team.module.css";
import { Card, Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";
function Team() {
  return (
    <>
      <Container>
        <Row className="d-flex text-center mt-5 pt-5 justify-content-center">
          <Col xs={4} md={2}>
            <span
              className={`${gbStyle.titleChipSmall} justify-content-center mb-5`}
            >
              THE TEAM
            </span>
          </Col>
        </Row>
        <Row className="justify-content-center gap-5">
          <Col xs={12} md={3} className="flex-grow-1">
            <Card className={`${styles.cardBody} border-0`}>
              <Card.Body>
                <Col xs={4} md={3}>
                  <Card.Title>
                    <span
                      className={`${gbStyle.titleChipSmall} ${styles.addOnStyleCOO} justify-content-center`}
                    >
                      CEO
                    </span>
                  </Card.Title>
                </Col>
                <Card.Text>
                  <span className={styles.imgTxt1}>Akinola Sowemimo</span>
                </Card.Text>
              </Card.Body>
              <Card.Img
                variant="top"
                className="rounded-4"
                src="/assets/images/aboutus/ola.png"
                alt="Akinola Sowemimo"
              />
              <Card.Text>
                <span className={styles.bioTxt}>
                  17+ years investment and finance experience across global
                  emerging markets. MBA from Imperial College London, Chief
                  Investment Officer (CIO), Ecobank Development Corporation.
                </span>
              </Card.Text>
            </Card>
          </Col>

          <Col xs={12} md={3} className="flex-grow-1">
            <Card className={`${styles.cardBody} border-0`}>
              <Card.Body>
                <Col xs={4} md={3}>
                  <Card.Title>
                    <span
                      className={`${gbStyle.titleChipSmall} ${styles.addOnStyleCEO} justify-content-center`}
                    >
                      COO
                    </span>
                  </Card.Title>
                </Col>
                <Card.Text>
                  <span className={styles.imgTxt1}>Eyitayo Kanadet</span>
                </Card.Text>
              </Card.Body>
              <Card.Img
                variant="top"
                className="rounded-4 h-100"
                src="/assets/images/aboutus/eyitayoCOO2.jpg"
                alt="Eyitayo Kanadet"
              />
              <Card.Text>
                <span className={styles.bioTxt}>
                  11+ years in strategic partnerships and portfolio management
                  for fintechs and banks across West Africa. Revenue expert with
                  unparalleled operational excellence.
                </span>
              </Card.Text>
            </Card>
          </Col>

          <Col xs={12} md={3} className="flex-grow-1 ">
            <Card className={`${styles.cardBody} border-0`}>
              <Card.Body>
                <Col xs={4} md={3}>
                  <Card.Title>
                    <span
                      className={`${gbStyle.titleChipSmall} ${styles.addOnStyleCTO} justify-content-center`}
                    >
                      CTO
                    </span>
                  </Card.Title>
                </Col>
                <Card.Text>
                  <span className={`${styles.imgTxt1} text-bold`}>
                    Toheeb Ogunleye
                  </span>
                </Card.Text>
              </Card.Body>
              <Card.Img
                variant="top"
                className="rounded-4"
                src="/assets/images/aboutus/toheeb.png"
                alt="Toheeb Ogunleye"
              />
              <Card.Text>
                <span className={styles.bioTxt}>
                  9+ years in software engineering, cyber-security, and
                  enterprise IT development with a focus on Financial
                  Technologies. Worked across Nigeria’s private and public
                  sector.
                </span>
              </Card.Text>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Team;
