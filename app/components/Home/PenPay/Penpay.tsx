import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";
import style from "./Penpay.module.css";

const PenPay = () => {
  return (
    <>
      {/* <div>Penpay</div> */}
      <Container style={{ marginTop: "115px" }}>
        <Row>
          <Row>
            <Col
              xs={10}
              md={10}
              className="d-flex justify-content-end top-3 position-absolute"
            >
              <img
                src="/assets/images/common/SmallPensionStar.svg"
                alt="small star"
                loading="lazy"
                className=""
              />
            </Col>
          </Row>

          <Col xs={12} md={6} className="d-flex justify-content-center">
            <div className={style.desktopView}>
              <img
                src="/assets/images/common/PenpayImage.svg"
                alt="penpayImage"
                loading="lazy"
                style={{ width: "100%" }}
              />
            </div>
          </Col>

          <Col xs={12} md={6} className="d-flex justify-content-center mb-4">
            <Col xs={12} md={10} className={style.BannerRight}>
              <Col xs={12} className={`${style.penpay} mb-4`}>
                <p className={`${gbStyle.titleChip} ${gbStyle.green} `}>
                  CERTIFI
                </p>
              </Col>

              <div className={style.block}>
                <Col xs={12} md={10}>
                  <h2 className={style.h2head}>
                    <em className={style.pen}>Certifi,</em> where you write your
                    own success story.
                  </h2>
                </Col>

                <Col xs={12} md={12}>
                  <h6 className={style.txt}>
                    Unlock your academic journey with Certifi. Whether
                    you&apos;re pursuing a bachelor&apos;s degree, postgraduate
                    studies, or an MBA, Pen offers tailored financial support to
                    make your educational dreams a reality. Explore our student
                    loans and start shaping your future today with Certifi at
                    your side.
                  </h6>
                </Col>
              </div>
            </Col>
          </Col>

          {/* mobile rendering */}
          <Col xs={12} md={6} className="d-flex justify-content-center">
            <div className={style.mobileView}>
              <img
                src="/assets/images/common/PENPAYIMGMobile.svg"
                alt="mobile"
                loading="lazy"
                style={{ width: "100%" }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default PenPay;
