"use client";
import React from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import style from './StudentEligibilityNew.module.css'
import gbStyle from '../../common.module.css'
import arrowIcon from "../../../../public/assets/images/students/studentArrow-forward.svg";
import Image from "next/image";

const StudentEligibility = () => {

  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Container>
      <div className="mt-5">
        <Row className="d-flex text-center justify-content-center">
        <Col xs={12} md={2} className="text-center mt-5 mb-3">
            <span className={`${gbStyle.titleChipSmall} justify-content-center`}>ELIGIBILITY</span>
          </Col>
        </Row>
        <Row className={`${style.pen_topdiv} text-center justify-content-center`}>
          <Col xs={12} md={9} className="text-center justify-content-center mb-4">
             <h2>All you need to have to qualify for a loan. No{' '} <span className={style.stroke}>hidden</span> fees. </h2>
          </Col>
        </Row>
        <Row className='d-flex text-center justify-content-center'>
          <Col xs={12} md={2} className="d-flex text-center mb-5 gap-5 justify-content-center">
              <img src="/assets/images/common/A1.svg" alt="A1" />
              <img src="/assets/images/common/A2.svg" alt="A2" />            
              <img src="/assets/images/common/A3.svg" alt="A3" />
            
          </Col>
        </Row>

        <Row className={`${style.mainContent} mt-5`}>
          <Col xs={12} md={5} className={style.pensionList}>
            <div className={style.pen_bottom_right}>
              <div className={style.pen_bottom_right_content}>
                <div
                  className={style.pen_bottom_right_content_heading_container}
                >
                  <div className={style.pen_bottom_right_content_heading}>
                    <h3 className='mb-5'>You qualify for a loan if you can provide these;</h3>
                  </div>
                  <ul className="list-group list-unstyled d-flex">
                    <li className="d-flex">
                      <img
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className="ms-3 mt-2">
                        6 months bank statement of Sponsor
                      </p>
                    </li>

                    <li className="d-flex">
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className="ms-3 mt-2">Proof of Admission for student</p>
                    </li>

                    <li className="d-flex">
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className="ms-3 mt-2">Valid ID Card of Sponsor</p>
                    </li>

                    <li className="d-flex">
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className="ms-3 mt-2">
                        School fees bill / Invoice in students name
                      </p>
                    </li>

                    <li className="d-flex">
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className="ms-3 mt-2">
                        Proof of Activated Remita by Sponsor
                      </p>
                    </li>
                  </ul>

                <div className="d-flex mt-5">
                  <Button className={`${gbStyle.primaryButtonGradient} mb-5 penButton`}>
                    Get a Loan in less than 5 minutes
                  </Button>
                  <a
                    onClick={scrollToLoanCalculator}
                    className="mt-3 ms-3"
                  >
                    Learn more
                    <Image
                      src={arrowIcon}
                      alt=""
                    />
                  </a>
                </div>
                </div>
              </div>
            </div>
          </Col>

          <Col xs={12} md={5} className={style.pensionList2}>
            <img
              src="/assets/images/common/PensionEligibilityImage.svg"
              alt="PenImage"
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </Col>
        </Row>
      </div>
    </Container>
  );
}

export default StudentEligibility






