/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
'use client'
import React from 'react'
import style from './StudentEligibilityNew.module.css'
import { ListGroup} from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import gbStyle from "../../common.module.css"



const listGroupStyle ={
  gap:'18px'
};

const listGroupItemStyle = {
  borderBottom: 'none',
  background: 'none ',
  justifycontent: 'flex-start',
	alignitems: 'center',
	gap: '8px',
	display: 'flex',
  padding:'0px'
};


const PentionerEligibility = () => {

  {/* const scrollToLoanCalculator = () =>{

  } */}
  return (
    <Container style={{marginTop: '115px'}}>
      <Row className="p-4 d-flex flex-column align-items-center justify-content-center mt-4">
        <Col xs={12} md={1} className="text-center">
          <p className={`${gbStyle.titleChip} ${gbStyle.grey}`}>ELIGIBILITY</p>
        </Col>

        <Col xs={12} md={11} className="text-center mt-4 mb-4">
        <h2>
            All you need to have to qualify for a loan. <br /> No{" "}
            <em className="typeTwo"> hidden</em> fees.
          </h2>
        </Col>
        {/* <Col xs={12} md={1} className="d-flex gap-5 align-middle justify-content-center">
          <div>
            <img src="/assets/images/common/A1.svg" alt="A1" />
          </div>
          <div>
            <img src="/assets/images/common/A2.svg" alt="A2" />
          </div>
          <div>
            <img src="/assets/images/common/A3.svg" alt="A3" />
          </div>
        </Col> */}
          <Col className='d-flex justify-content-center'>
                <img src="/assets/images/common/threeStars.svg" alt="A1" />
              </Col>
      </Row>

      <Row>
        <Col  xs={12} md={5} className={`${gbStyle.listContainer} ${style.containerGap}`}>

                <h3>You qualify for a loan if you can provide these;</h3>

                <ListGroup variant="flush" style={listGroupStyle}>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>6 months bank statement of Sponsor</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    {" "}
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>Proof of Admission for student </h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />

                    <h6>Valid ID Card of Sponsor</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>Proof of Address of Sponsor</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>School fees bill / Invoice in students name</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>
                    Proof of Activated Remita by Sponsor
                    </h6>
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
          <img
            src="/assets/images/common/PensionEligibilityImage.svg"
            style={{
              width: "100%",
            }}
            className={style.certificateStyle}
          />
        </Col>
      </Row>

    </Container>


  );
}

export default PentionerEligibility