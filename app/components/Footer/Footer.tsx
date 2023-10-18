import React from 'react'
import './Footer.css'
import styles from './Footer.module.css'
import Image from 'next/image'
import logo from '../../../public/assets/images/common/logo.svg'
import facebook from '../../../public/assets/images/socials/facebook.svg'
import linkedin from '../../../public/assets/images/socials/linkedin.svg'
import instagram from '../../../public/assets/images/socials/instagram.svg'
import twitter from '../../../public/assets/images/socials/twitter.svg'
import { Container, Row , Col} from 'react-bootstrap'

const Footer = () => {
  return (
    <section>
    <Container fluid className="footer">
      <Row className="justify-content-between">
     <Col xs={12} md={3} className="text-md-left mb-3 mb-md-0">
            <Image src={logo}  alt="Penaid logo"/>
            <p className='para-width'>Providing social and economic safety nets to pensioners, students and other underserved communities across Africa</p>
            <div className="social-icons">
                <Image src={linkedin} alt="LinkedIn" className="mr-2" />
                <Image src={twitter} alt="Twitter" className="mr-2" />
                <Image src={instagram} alt="Instagram" className="mr-2" />
                <Image src={facebook} alt="Facebook" />
            </div>
        </Col>
        <Col xs={6} md={2} className="mb-3 mb-md-0 order-1 order-md-1 max-content-xs">
          <h5>Products</h5>
          <ul className="list-unstyled">
            <li>Student Loan</li>
            <li>Pensioner Loan</li>
          </ul>
        </Col>
        <Col xs={6} md={2} className="order-2 order-md-2 max-content-xs">
          <h5>Legal</h5>
          <ul className="list-unstyled">
            <li>Terms & Condition</li>
            <li>Privacy Policy</li>
          </ul>
        </Col>
        <Col xs={12} md={2} className="mb-3 mb-md-0 order-3 order-md-3">
          <h5>Company</h5>
          <ul className="list-unstyled">
            <li>Our Stories</li>
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Career</li>
          </ul>
        </Col>
      </Row>
      <Row className="justify-content-center copyright">
        <Col xs={12} className="text-center">
          <small>Copyright 2022 © Penaid</small>
        </Col>
      </Row>
    </Container>
    </section>
  );
}

export default Footer;

