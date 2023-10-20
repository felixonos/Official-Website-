import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import style from './StudentEligibilityNew.module.css'
import someStyle from '../../common.module.css'

const StudentEligibility = () => {
  return (
    <Container>
      <div className={style.pensionlayout}>
        <Row className={style.pen_topdiv}>
          <Col xs={12} md={4} className={style.pensioners_text_container}>
            <p className={style.pensioners_text}>ELIGIBILITY</p>
          </Col>
          <Col xs={12} className={style.pen_bigtext}>
            All you need to have to qualify for a loan. <br /> No{" "}
            <span className={style.pen_b}> hidden</span> fees.
            <span className={style.pen_bigtext2}>
              {" "}
              <img src="/assets/images/common/colorSignature.svg" alt="" />
            </span>
          </Col>
          <Col xs={12} md={2} className={style.threeIcons}>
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
          <Col xs={12} md={5} className={style.pensionList}>
            <div className={style.pen_bottom_right}>
              <div className={style.pen_bottom_right_content}>
                <div
                  className={style.pen_bottom_right_content_heading_container}
                >
                  <div className={style.pen_bottom_right_content_heading}>
                    You qualify for a loan if you can provide these;
                  </div>
                  <ul className={style.ul}>
                    <li className={style.li}>
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className={style.p}>
                        6 months bank statement of Sponsor
                      </p>
                    </li>

                    <li className={style.li}>
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className={style.p}>Proof of Admission for student</p>
                    </li>

                    <li className={style.li}>
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className={style.p}>Valid ID Card of Sponsor</p>
                    </li>

                    <li className={style.li}>
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className={style.p}>
                        School fees bill / Invoice in students name
                      </p>
                    </li>

                    <li className={style.li}>
                      <img
                        className={style.img}
                        src="/assets/images/common/tick-circle-solid.svg"
                        alt=""
                      />
                      <p className={style.p}>
                        Proof of Activated Remita by Sponsor
                      </p>
                    </li>
                  </ul>

                  <div className={style.pen_bottom_right_bottom_container}>
                    <button>Get a Loan in less than 5 minutes</button>
                    <a href="#">
                      Learn More
                      <img src="/assets/images/ion_arrow-forward.svg" alt="" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Col>

          <Col xs={12} md={6} className={style.pensionList2}>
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






