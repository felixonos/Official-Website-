/* eslint-disable @next/next/no-img-element */
'use client'
import React from 'react'
import { Card, Col } from 'react-bootstrap'
import { Container, Row } from 'react-bootstrap'
import style from './StudentsNew.module.css'
import gbStyle from "../../common.module.css"
import { ListGroup } from 'react-bootstrap'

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


const Students = () => {
  return (
    // <div>Students</div>
    <>


      <Container style={{marginTop: '115px'}}>
        <Row className="p-4 d-flex flex-column align-items-center justify-content-center mt-4" style={{marginBottom: '40px',
            position: "relative",
            width: "100%",
            backgroundPositionX: '100%',
            backgroundPositionY: '100%',
            backgroundSize: '80px',
            backgroundImage:
              'url("/assets/images/common/newgreenStar.svg")',
            backgroundRepeat: "no-repeat",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
      }}>

        <Row className='mb-4'>
          <Col xs={10} md={4} className="position-absolute">
          <img src="/assets/images/common/studentStar.svg" alt="" className={style.r3} style={{width:' 5%'}} />
          </Col>

          <Col xs={12} className="text-center">
            <p className={`${gbStyle.titleChip} ${gbStyle.orange} `}>
              STUDENTS
            </p>
          </Col>
        </Row>

        <Row>
        {/* <Col xs={10} md={11} xl={10} className="d-flex justify-content-end position-absolute mt-5" style={{marginTop:'70px'}}>
          <img src="/assets/images/common/newgreenStar.svg" alt="" className={style.d6} style={{width: '5%'}} />
          </Col> */}

        </Row>

          <Row>
          <Col xs={12} className="text-center">
            <h2>

              Unlock the value of your <em>education.</em> Get affordable loans
              to accelerate your dreams.
            </h2>
          </Col>
          {/* style={{
          position: "relative",
          width: "100%",
           // Set the height as needed
          backgroundImage:
            'url("/assets/images/common/newgreenStar.svg")',
          // backgroundSize: "cover",
          backgroundPositionX: "100%",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          // borderRadius: "15px",
        }} */}

          </Row>
        </Row>

        {/* image section and Text */}
        <Row className="Justify-content-between gap-2">
          <Col xs={12} md={5}
            className={`${gbStyle.listContainer} ${gbStyle.listContent}`}
          >
            <h3> Your dreams are valid. Let’s make them come true! 👨🏽‍🎓</h3>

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
            {/*  */}
            <Card style={{border:'none'}}>
            <div>
              <img src="/assets/images/common/studentMan.svg" alt="" style={{width:'100%'}}/>
              {/* <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "634px", // Set the height as needed
                  backgroundImage:
                    'url("/assets/images/common/studentMan.svg")',
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: "15px",
                }}
              >

                <img
                  src="/assets/images/common/studentCollected.svg"
                  alt=""
                  style={{
                    position: "absolute",
                    top: "82%",
                    transform: "translate(-50%, -50%)",
                  }}
                />
              </div> */}
            </div>

            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default Students