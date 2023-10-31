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
    <Container className={style.redStar}>
      <Row className={`${style.greenStar}`}>


      <Row className="d-flex flex-column align-items-center gap-3 mt-5">
        <Col
          xs={2}
          md={1}
          className={`${gblStyle.titleChip} ${gblStyle.grey}`}
        >
          FAQS
        </Col>
        <Col>
          {/* what customer say */}
          <h2 className="mb-4">What questions do you have?</h2>
        </Col>
      </Row>

      {/* <Card className="d-flex justify-content-center">
        <FaqBlock showTabs={false} />
      </Card> */}

        <Row>

        {/* <Col xs={10} md={10}  className="d-flex  d-none d-md-flex justify-content-end position-absolute mt-3">
        <img src="/assets/images/common/greenLeaf.svg
        " alt="" />
        </Col> */}
        </Row>

      <Row className={style.faqBand}>
        <Col >
      <FaqBlock showTabs={false} showHeader={false} showFooter={false } />
        </Col>


      <Row className='d-flex justify-content-center mt-4'>
        <Col xs={7} md={3}>
        <h6 className={style.moreQ}>More questions? <span className={style.contact}>Contact Us </span></h6>
        </Col>
      </Row>
      </Row>

      <Row>
        {/* <Col>
        </Col> */}

        {/* <Col xs={10} md={11} xl={10} className="d-none d-md-block">
        <img src="/assets/images/common/redLeaf.svg
        " alt="" />
        </Col> */}

      </Row>


      </Row>

    </Container>



  );
}

export default FAQ