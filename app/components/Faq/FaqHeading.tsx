import React from 'react'
import styles from './Faq.module.css'
import { Container, Row, Col, Button } from 'react-bootstrap';
const {faqSubHeading, faqHeading} = styles

const FaqHeading = () => {
  return (
        <Container>
            <Row className="justify-content-center mt-5">
                <Col xs={12} md={8} className="text-center">
                    <h1 className={faqHeading}>FAQs</h1>
                    <p className={faqSubHeading}>We have answered any questions that you may have. If there are more, Please reach out to us.</p>
                </Col>
            </Row>
        </Container>
  )
}

export default FaqHeading