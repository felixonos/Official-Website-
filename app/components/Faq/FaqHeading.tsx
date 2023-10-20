import React from 'react'
import styles from './Faq.module.css'
import { Container, Row, Col, Button } from 'react-bootstrap';
import Image from 'next/image'
const { faqSubHeading, width, customRight } = styles
import wave from '../../../public/assets/images/faq/faq-wavy.svg'

const FaqHeading = () => {
  return (
        <Container className={faqSubHeading}>
            <Row className="justify-content-center mt-5">
                <Col xs={12} md={8} className="d-flex  flex-column justify-content-center align-items-center">
                    <h1 className='faq'>FAQs</h1>
                    <h4 className={`${width} faqSubTitle`}>We have answered any questions that you may have. If there are more, Please reach out to us.</h4>
                </Col>
          </Row>
          <Image src={wave} className={`${customRight} position-absolute d-none d-md-block`} alt="wave icon"/> 
        </Container>
  )
}

export default FaqHeading