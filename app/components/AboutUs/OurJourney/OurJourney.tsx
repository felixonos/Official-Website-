import React from 'react'
import styles from "./OurJourney.module.css";
import Image from "next/image";
import Icon1 from "../../../../public/assets/images/aboutus/Icon1.svg";
import Icon2 from "../../../../public/assets/images/aboutus/Icon2.svg";
import { Card, Col, Container, Row } from 'react-bootstrap';
import gbStyle from "../../common.module.css";
function OurJourney() {
  return (
   <>
    <Container>
            <Row className="mt-5">
              <Col className="d-flex justify-content-center" xs={12} md={5}>
                 <Image src={Icon1} alt="" />
              </Col> 

              <Col xs={12} md={10} className="d-flex justify-content-end">
                <Image src={Icon2} alt="" />
              </Col>
            </Row>
                    
           <Row className="mt-5">
            <Col xs={12} md={4} className='mb-4 mt-3'>
                <span className={`${gbStyle.titleChip} ${gbStyle.orangeHeader} `}>OUR JOURNEY</span>
            </Col>
           </Row>
           <Row>
              <Col xs={12} md={11}>
                <span className={`${gbStyle.h1LightWeight} ${styles.smallScreenFont}`}>
                    Since 2018, our mission has been to actively seek out underserved communities and provide them with social and economic safety nets. 
                </span>
                </Col>
           </Row>
            <Row>
                <Col xs={12} md={8} className={`${styles.desSmallFont} mb-1`}>
                  <span className={styles.descriptionFont}>We do this by providing free medical checkups, financial, business and health seminars as well as small loans of up to N1,000,000.</span>
                </Col>
            </Row>
            <Row className="justify-content-center gap-4">
                <Col xs={12} md={3} className="flex-grow-1">
                    <Card>
                        <Card.Img variant="top" src="/assets/images/aboutus/aboutUsImg1.svg" />
                    </Card>
                </Col>
                
                <Col xs={12} md={3} className="flex-grow-1">
                    <Card>
                        <Card.Img variant="top" src="/assets/images/aboutus/aboutUsImg2.svg" />
                    </Card>
                </Col>
            </Row>
    </Container>
   </>
  )
}

export default OurJourney