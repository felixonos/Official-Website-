import React from 'react'
import {Container, Row, Col, Accordion, Button, Card, Tab, Tabs } from 'react-bootstrap';
import styles from './Faq.module.css'
import gbStyle  from '../common.module.css';
const {faqFooterMargin, haveAQuestion, reachOutText} = styles

const FaqHaveQuestion = () => {
   return (
  
      <Container className={`${faqFooterMargin} d-flex justify-content-center align-items-center`}>
      <Row className="w-100 justify-content-center align-items-center">
        <Col xs={12} md={8} lg={6} className="text-center">
          <h2 className="headerTitle">Still have questions?</h2>
          <p className={`${reachOutText} mx-auto`}>Reach out to us by clicking the button below.</p>
          <Button className={`${gbStyle.primaryButtonGradient} penButton mx-auto mt-4 fw-bold`}>Contact Us</Button>
        </Col>
      </Row>
    </Container>
  );
}

export default FaqHaveQuestion