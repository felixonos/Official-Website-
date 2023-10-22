import React from "react";
import Image from "next/image";
import styles from "./Team.module.css";
import teamMPImage1 from "../../../../public/assets/images/aboutus/aboutusImg5.svg";
import teamMPImage2 from "../../../../public/assets/images/aboutus/aboutusImg6.svg";
import teamMPImage3 from "../../../../public/assets/images/aboutus/aboutusImg7.svg";
import { Card, Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";
function Team() {
  return (
    <>
      <Container>
          <Row className="d-flex text-center mt-5 pt-5 justify-content-center">
                <Col xs={12} md={2}>
                    <span className={`${gbStyle.titleChipSmall} justify-content-center mb-5`}>THE TEAM</span>
                </Col>
          </Row>
          <Row className="justify-content-center gap-5">
            <Col xs={12} md={3} className="flex-grow-1">
              <Card className={styles.cooCardStyle}>
              <Card.Body>
                <Col xs={12} md={3}>
                <Card.Title><span className={`${gbStyle.titleChipSmall} ${styles.addOnStyleCOO} justify-content-center`}>COO</span></Card.Title>
                </Col>
                <Card.Text>
                <span className={styles.imgTxt1}>Akinola Sowemimo</span>
                </Card.Text>
              </Card.Body>
              <Col xs={12} md={11} className="d-flex text-center justify-content-center">
                <Card.Img variant="top" className="d-flex justify-content-center" src="/assets/images/aboutus/aboutusImg5.svg" />
              </Col>
              </Card>
            </Col>

            <Col xs={12} md={3} className="flex-grow-1">
              <Card className="border-0">
              <Card.Body>
                <Col xs={12} md={3}>
                  <Card.Title><span className={`${gbStyle.titleChipSmall} ${styles.addOnStyleCEO} justify-content-center`}>CEO</span></Card.Title>
                </Col>
                <Card.Text>
                <span className={styles.imgTxt1}>Eyitayo Kanadet</span>
                </Card.Text>
              </Card.Body>
              <Card.Img variant="top" className="rounded-4" src="/assets/images/aboutus/aboutusImg6.svg" />
              </Card>
            </Col>

            <Col xs={12} md={3} className="flex-grow-1">
              <Card className="border-0">
              <Card.Body>
                <Col xs={12} md={3}>
                  <Card.Title><span className={`${gbStyle.titleChipSmall} ${styles.addOnStyleCTO} justify-content-center`}>CTO</span></Card.Title>
                </Col>
                <Card.Text>
                <span className={styles.imgTxt1}>Toheeb Ogunleye</span>
                </Card.Text>
              </Card.Body>
              <Card.Img variant="top" className="rounded-4" src="/assets/images/aboutus/aboutusImg7.svg" />
              </Card>
            </Col>
          </Row>        
      </Container>
    </>
  );
}

export default Team;
