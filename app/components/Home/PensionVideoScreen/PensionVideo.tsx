"use client";
import React from "react";
import { Col, Container, Row, Button } from "react-bootstrap";
import style from "./PensionVideoNew.module.css";
import gbStyle from "../../common.module.css";

const PensionVideo = () => {
  const processedVideoSrc = "https://www.youtube.com/embed/qonmqDJpptA";

  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById("LonCalculator");
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Container>
        <Row className={style.sectionOne}>
          <Col xs={12} md={4} className="text-center">
            <div className={style.desktopView}>
              <div className={style.videoLayer2}>
                <div className={style.videoLayer}>
                  {/* <div >Video here</div> */}
                  {/* <iframe
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "20px",
                    }}
                    src={processedVideoSrc}
                    width="100%"
                    loading="lazy"
                    height="315"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  /> */}
                  <img
                    src="/assets/images/common/yellowImage.jpeg"
                    alt=""
                    style={{ width: "100%", borderRadius: "20px" }}
                  />
                </div>
              </div>
            </div>
          </Col>

          <Col xs={12} md={7} className="text-md-left mb-3 mb-md-0 mr-2">
            <div className="d-flex justify-content-between">
              <p className={style.homeChip}>
                <span
                  className={`${gbStyle.primaryButtonGradient} ${style.newChip}`}
                >
                  New!
                </span>{" "}
                <span className={style.p1}>
                  Get affordable loans like never before! 🥳
                </span>
              </p>
            </div>

            <h1 className={style.headline}>
              We&apos;ve got your back,{" "}
              <span className={style.headlineSub}>always!</span>
              {/* Turn your <em>pension </em> into
            possibilities with customized loan solutions */}
            </h1>

            <p>
              Through life&apos;s ups and downs, Penaid is the steady hand that
              ensures your financial well-being.
            </p>

            <Row className="d-flex gap-3 mt-4">
              <Col xs={12} md={5}>
                <Button
                  onClick={scrollToLoanCalculator}
                  className={`${gbStyle.primaryButtonGradient} ${style.btnTxt}  penBtn22 w-100 text-center`}
                >
                  Learn more about Penaid
                </Button>
              </Col>

              <Col xs={12} md={5} className={style.play}>
                <div className="align-self-center mt-3">
                  <img
                    src="/assets/images/common/Gridicons_play.svg"
                    alt="grid"
                    loading="lazy"
                  ></img>
                  <span> Play Testimonial Video</span>
                </div>
              </Col>

              <Col xs={12} className={style.float}>
                <img
                  className="d-flex d-md-none"
                  src="/assets/images/common/curveArrow.svg"
                  alt="curve"
                  loading="lazy"
                ></img>
              </Col>
            </Row>
          </Col>

          {/* mobile  rendering */}
          <Col xs={12} md={4} className="text-center">
            <div className={style.mobileView}>
              <div className={style.videoLayer2}>
                <div className={style.videoLayer}>
                  {/* <div >Video here</div> */}
                  {/* <iframe
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "20px",
                    }}
                    src={processedVideoSrc}
                    width="100%"
                    loading="lazy"
                    height="315"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  /> */}

                  <img
                    src="/assets/images/common/yellowImage.jpeg"
                    alt=""
                    style={{ width: "100%", borderRadius: "20px" }}
                  />
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default PensionVideo;
