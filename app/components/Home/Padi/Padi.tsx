import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import style from "./Padi.module.css";
import gbStyle from "../../common.module.css";

const Padi = () => {
  return (
    <>
      {/* <div>Padi</div> */}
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

          <Col
            xs={12}
            md={6}
            className={`${style.desktopView} d-flex justify-content-center`}
          >
            <div className={style.cont}>
              <img
                src="/assets/images/common/PadiImage.svg"
                alt="padiImage"
                loading="lazy"
                style={{ width: "100%" }}
                className={style.desktopView}
              />
            </div>
          </Col>

          <Col xs={12} md={6} className="d-flex justify-content-center">
            <Col xs={12} md={10} className={style.BannerRight}>
              <Col xs={12} className={style.padi}>
                <p className={`${gbStyle.titleChip} ${gbStyle.green} `}>PADI</p>
              </Col>

              <div className={style.block}>
                <Col xs={12} md={10}>
                  <h2 className={style.h2head}>
                    <em className={style.pen}>Padi,</em> your friend for life.
                  </h2>
                </Col>

                <Col xs={12} md={12}>
                  <h6 className={style.txt}>
                    Are you a pensioner seeking financial peace of mind? Padi is
                    your exclusive portal to secure your retirement. Discover
                    our pension loans designed to provide you with the financial
                    comfort you deserve. Let Padi be your partner in this new
                    phase of life, ensuring your golden years are truly golden.
                  </h6>
                </Col>
              </div>
            </Col>
          </Col>

          <Col
            xs={12}
            md={6}
            className={`${style.mobileView} d-flex justify-content-center`}
          >
            <div className={style.cont}>
              <img
                src="/assets/images/common/PadiImage.svg"
                alt="padiImage"
                loading="lazy"
                style={{ width: "100%" }}
                className={style.mobileView}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Padi;
