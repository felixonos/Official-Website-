import { Card, Container } from 'react-bootstrap'
import React from 'react'
import FaqBlock from '../../Faq/Faq'
import { Row } from 'react-bootstrap'
import { Col } from 'react-bootstrap'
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

    </Container>



  );
}

export default FAQ