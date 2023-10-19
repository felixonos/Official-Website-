'use client'
import React from 'react'
import style from './PentionerEligibilityNew.module.css'
import { Image, ListGroup} from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import gbStyle from "../../common.module.css";
// import { Button } from 'react-bootstrap';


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
  return (
    <Container>
      {/* <div className={style.pensionlayout}> */}
      <Row className={style.pen_topdiv}>
        <Col xs={12} md={1}>
          <p className={`${gbStyle.titleChip} ${gbStyle.grey}`}>ELIGIBILITY</p>
        </Col>

        <Col xs={12} md={11} className="justify-content-center">
          <h1>
            All you need to have to qualify for a loan. <br /> No{" "}
            <em className="typeTwo"> hidden</em> fees.
          </h1>
        </Col>
        <Col xs={12} md={1} className="d-flex gap-4 align-middle">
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

      <Row className={style.container}>
        <Col xs={12} md={6} className={gbStyle.listContainer}>

                <h3>You qualify for a loan if you can provide these;</h3>

                <ListGroup variant="flush" style={listGroupStyle}>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>Retirement Letter/Pension Certificate</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    {" "}
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>Government Issued ID</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />

                    <h6>Recent utility bill</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>Passport photograph</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>Most recent Bank statements (Last 6 Months)</h6>
                  </ListGroup.Item>
                  <ListGroup.Item style={listGroupItemStyle}>
                    <img
                      className={style.img}
                      src="/assets/images/common/tick-circle-solid.svg"
                      alt=""
                    />
                    <h6>
                      Valid ATM Card i.e not expiring soon and activated for
                      online use.
                    </h6>
                  </ListGroup.Item>
                </ListGroup>

                {/* ============================ */}

                <div className='d-flex justify-content-start gap-3 mt-4'>
                  <button
                    className={`${gbStyle.primaryButtonGradient}penButton`}
                  >
                    Get a Loan in less than 5 minutes
                  </button>
                  <a href="#">
                    Learn More
                    <img src="/assets/images/ion_arrow-forward.svg" alt="" />
                  </a>
                </div>

        </Col>

        <Col xs={12} md={6}>
          <Image
            src="/assets/images/common/PensionEligibilityImage.svg"
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
            }}
          ></Image>
        </Col>
      </Row>
      {/* </div> */}
    </Container>
  );
}

export default PentionerEligibility