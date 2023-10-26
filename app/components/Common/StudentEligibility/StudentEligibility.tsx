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
  gap:'24px'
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

  const scrollToLoanCalculator = () =>{

  }
  return (
    <Container className={style.mainContainer}>
      <Row className="p-4 d-flex flex-column align-items-center justify-content-center mt-4">
        <Col xs={12} md={1} className="text-center">
          <p className={`${gbStyle.titleChip} ${gbStyle.grey}`}>ELIGIBILITY</p>
        </Col>

        <Col xs={12} md={11} className="text-center mt-4">
          <h2>
            All you need to have to qualify for a loan. No{" "}
            <span className={style.stroke}> hidden</span> fees.
          </h2>
        </Col>
        <Col xs={12} md={1} className="d-flex gap-4 mt-4 align-middle justify-content-center">
          <div>
            <img src="/assets/images/common/A1.svg" alt="A1" />
          </div>
          <div>
            <img src="/assets/images/common/A2.svg" alt="A2" />
          </div>
          <div>
            <img src="/assets/images/common/A3.svg" alt="A3" />
          </div>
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

                {/* <div className='d-flex justify-content-start gap-3 mt-4'>
                  <button
                    className={`${gbStyle.primaryButtonGradient} ${style.btnMobile} penButton`}
                  >
                    Get a Loan in less than 5 minutes
                  </button>
                  <a href="#" className="text-center align-self-center" style={{color:'#32312F'}}>
                   Learn More
                   <img
                      src="/assets/images/students/studentArrow-forward.svg" alt=""
                    />
                  </a>
                </div> */}
                <Row onClick={scrollToLoanCalculator} className={`${style.buttonItem} mt-3 gap-1`}>
                  <Col xs={8} md={3} className={`${style.columnElement} flex-grow-1`}>
                    <button className={`${gbStyle.primaryButtonGradient} ${style.btnMobile} mb-5 mt-md-5 penButton`}>
                    Get a Loan in less than 5 minutes
                    </button>
                  </Col>
                  <Col xs={2} md={2} className="text-start mt-md-5 pt-md-2 flex-grow-1">
                    <a
                    className="mt-md-5 text-decoration-none"
                  >
                    <span className={`${style.fontMobile}`}>
                      <span className={style.learnMore}>Learn more</span>
                      <img
                        src="/assets/images/students/studentArrow-forward.svg"
                        alt=""
                     />
                    </span>
                  </a>
                  </Col>
                </Row>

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