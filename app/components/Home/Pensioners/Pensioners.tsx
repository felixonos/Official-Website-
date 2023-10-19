'use client'
import React from 'react'
import { ListGroup } from 'react-bootstrap'
import { Col, Container, Image, Row } from 'react-bootstrap'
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
  gap:'24px'
};



const Pensioners = () => {
  return (
    <Container>
      {/* <div className={style.pensionlayout}> */}
      <Row className={style.pen_topdiv}>
        {/* <img src="/assets/images/common/SmallPensionStar.svg" alt="" className={style.d6} />
    <img src="/assets/images/common/pensionStar.svg" alt="" className={style.r3} /> */}
        <Col xs={12} md={2}>
          <p className={`${gbStyle.titleChip} ${gbStyle.green} `}>PENSIONERS</p>
        </Col>

        <Col xs={12} md={10} className="justify-content-center">
          <h1>
            Experience retirement on your terms. Get <em>pension</em> loans that
            empower you.
          </h1>
        </Col>
      </Row>

      {/* container to text and image */}
      <Row className={style.container}>
        <Col
          xs={12}
          md={6}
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
        </Col>

        <Col xs={12} md={6} className={style.pensionList2}>
          <div>
            <Image
              src="/assets/images/common/pensionAward.svg"
              alt="pensionAward"
              // className={style.pensionAward}
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>

          <Row className="d-flex justify-between">
            <Col xs={12} md={6}>
              <Image
                src="/assets/images/common/loanDisbursed.svg"
                alt="loan-disbursed"
                sizes="100vw"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </Col>

            <Col xs={12} md={6}>
              <Image
                src="/assets/images/common/HappyBeneficiary.svg"
                alt="beneficiary"
                sizes="100vw"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />
            </Col>
          </Row>
        </Col>
      </Row>

      {/* </div> */}
    </Container>
  );
}

export default Pensioners