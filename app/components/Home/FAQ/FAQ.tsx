import { Card, Container } from 'react-bootstrap'
import React from 'react'
import FaqBlock from '../../Faq/Faq'
import { Row } from 'react-bootstrap'
import { Col } from 'react-bootstrap'
import style from './FAQNew.module.css'
import gblStyle from '../../common.module.css'

const FAQ = () => {
  return (
    // <div>FAQ</div>
    <Container>
      <Row className="d-flex flex-column align-items-center gap-3 mt-5">
        <Col
          xs={2}
          md={1}
          className={`${gblStyle.titleChip} ${gblStyle.grey}`}
        >
          FAQ
        </Col>
        <Col>
          {/* what customer say */}
          <h2 className="mb-4">What questions do you have?</h2>
        </Col>
      </Row>

      {/* <Card className="d-flex justify-content-center">
        <FaqBlock showTabs={false} />
      </Card> */}


      <FaqBlock showTabs={false} showHeader={false} showFooter={false } />

      <Row className='d-flex justify-content-center mt-4'>
        <Col xs={7} md={3}>
        <h6 className={style.moreQ}>More questions? <span className={style.contact}>Contact Us </span></h6>
        </Col>
      </Row>

    </Container>



  );
}

export default FAQ