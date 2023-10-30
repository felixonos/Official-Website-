/* eslint-disable @next/next/no-img-element */
'use client'
import React from 'react'
import { Card, ListGroup } from 'react-bootstrap'
import { Col, Container,Row } from 'react-bootstrap'
import style from './PensionersNew.module.css'
import gbStyle from "../../common.module.css"

const listGroupItemStyle = {
  borderBottom: 'none',
  background: 'none ',
  justifycontent: 'flex-start',
	alignitems: 'center',
	gap: '8px',
	display: 'flex',
  padding:'0px'
};

const listGroupStyle ={
  gap:'18px'
};



const Pensioners = () => {
  return (
    <Container style={{marginTop: '115px'}}>
      <Row className="p-4 d-flex flex-column align-items-center justify-content-center mt-4">
         <Row>
        <Col xs={10} md={10} className="d-flex justify-content-end top-3 position-absolute">
        <img src="/assets/images/common/SmallPensionStar.svg" alt="" className={style.d6} />
        </Col>
      </Row>

        <Col xs={12} className="text-center">
          <p className={`${gbStyle.titleChip} ${gbStyle.green} `}>PENSIONERS</p>
        </Col>

      <Row className='mt-4'>
        <Col xs={2} md={1} className={`${style.r3} position-absolute top-5`}>
        <img src="/assets/images/common/pensionStar.svg" alt="" style={{width:'100%', height:'100%'}} />
        </Col>

        <Col xs={12} className="text-center">
          {/* <h2 style={{fontSize: '40px'}}>
              Experience retirement on your terms. Get  <span className={`${style.stroke} ${gbStyle.strokeColor}`}>pension</span> loans that
            empower you.
            </h2> */}
             <h2 className={`${style.whyChooseUs} mt-4`}>
                    Here's why we are the ultimate choice for <span className={`${style.stroke} ${gbStyle.strokeColor}`}>affordable</span> tuition loans
              </h2>
        </Col>
      </Row>
      </Row>

      {/* container to text and image */}
      <Row className="justify-content-between gap-2">
        <Col xs={12} md={5}
          className={`${gbStyle.listContainer} ${gbStyle.listContent}`}
        >
          <h3>Access affordable pension loans with ease 👌🏽</h3>

          <ListGroup variant="flush" style={listGroupStyle}>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt=""
              />
              <h6>No collateral required whatsoever</h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              {" "}
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt=""
              />
              <h6>
                Amazing support staff ready to answer all of your questions
              </h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt=""
              />

              <h6>Smooth and without unnecessary stress</h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt=""
              />
              <h6>Sign-up to credit alert takes only 7 working days</h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt=""
              />
              <h6>Check your repayment balance with USSD</h6>
            </ListGroup.Item>
            <ListGroup.Item style={listGroupItemStyle}>
              <img
                className={style.img}
                src="/assets/images/common/tick-circle-solid.svg"
                alt=""
              />
              <h6>Build up your credit-worthiness.</h6>
            </ListGroup.Item>
          </ListGroup>

          <div className='d-flex justify-content-start gap-3 mt-1'>
                  <button
                    className={`${gbStyle.primaryButtonGradient} penButton`}
                  >
                    Get a Loan in less than 5 minutes
                  </button>
                  <a href="#" className="text-center align-self-center" style={{color:'#3B8751', textDecoration:'none'}}>
                   Learn More
                    <img src="/assets/images/common/greenArrow.svg" alt=""/>
                  </a>
                </div>
        </Col>

        <Col xs={12} md={5} className="flex-grow-1">
          <Card style={{border:'none'}}>

          <div>
            <img
              src="/assets/images/common/pensionAward.svg"
              alt="pensionAward"
              style={{
                width: "100%",
              }}
            />
          </div>

          <Row className="d-flex gap-2">
            <Col xs={5} md={5} className="flex-grow-1">
              <img
                src="/assets/images/common/loanDisbursed.svg"
                alt="loan-disbursed"
                style={{
                  width: "100%",
                }}
              />
            </Col>

            <Col xs={5} md={5} className="flex-grow-1">
              <img
                src="/assets/images/common/HappyBeneficiary.svg"
                alt="beneficiary"
                style={{
                  width: "100%",
                }}
              />
            </Col>
          </Row>

          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Pensioners