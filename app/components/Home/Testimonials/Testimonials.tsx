/* eslint-disable @next/next/no-img-element */

import React from "react";
import { Card, Col } from "react-bootstrap";
import { Container, Row } from "react-bootstrap";
import style from "./TestimonialsNew.module.css";
import gblStyle from "../../common.module.css";

const Testimonials = () => {
  return (
    // <div>Testimonials</div>
    <>
      <Container
        className="d-flex flex-column justify-content-end align-items-center gap-5 p-3"
        style={{ marginTop: "115px" }}
      >
        <Row className="d-flex flex-column align-items-center gap-3 ">
          <Col
            xs={12}
            md={3}
            className={`${gblStyle.titleChip} ${gblStyle.grey}`}
          >
            {/*  Testimonial*/}
            TESTIMONIALS
          </Col>
          <Col>
            {/* what customer say */}
            <h2 className="">What our customers are saying</h2>
          </Col>
        </Row>

        {/* img card sections with text */}
        <Col>
          <div
            className="card mb-3 "
            style={{
              maxWidth: "940px",
              borderRadius: "32px",
              background: "#F7F7F7",
              border: "none",
            }}
          >
            <div
              className="row g-0 d-flex align-items-center p-3"
              style={{ padding: "20px 112px 20px 20px" }}
            >
              {/* <div className="col-md-4">
                <img
                  src="/assets/images/common/testyImage1.svg"
                  className="rounded-start w-100"
                  alt="..."
                  style={{ borderRadius: "20px" }}
                  loading="lazy"
                />
              </div> */}
              <div className="col-md-7">
                <div className="card-body p-md-3 gap-1 ">
                  <img
                    src="/assets/images/common/testIcon.svg"
                    alt="test icon"
                    loading="lazy"
                  />
                  <h6 className="card-text">
                    {" "}
                    Worried you might not get the right loan for your dream
                    school? Penaid is here for you. We aim to provide the.
                    Worried you might not get the right loan for your dream
                    school? Penaid is here for you. We aim to provide the{" "}
                  </h6>
                  <h5 className="card-text" style={{ color: "#575654" }}>
                    Stephen Benson
                  </h5>
                </div>
              </div>
            </div>
          </div>

          <div
            className="card mb-3 "
            style={{
              maxWidth: "940px",
              borderRadius: "32px",
              background: "#F7F7F7",
              border: "none",
            }}
          >
            <div
              className="row g-0 d-flex align-items-center p-3"
              style={{ padding: "20px 112px 20px 20px" }}
            >
              {/* <div className="col-md-4">
                <img
                  src="/assets/images/common/testyImage2.svg"
                  className="img-fluid rounded-start w-100"
                  alt="test2"
                  loading="lazy"
                />
              </div> */}
              <div className="col-md-7">
                <div className="card-body p-md-3 gap-1">
                  <img
                    src="/assets/images/common/testIcon.svg"
                    alt="test3"
                    loading="lazy"
                  />
                  <h6 className="card-text">
                    {" "}
                    Worried you might not get the right loan for your dream
                    school? Penaid is here for you. We aim to provide the.
                    Worried you might not get the right loan for your dream
                    school? Penaid is here for you. We aim to provide the{" "}
                  </h6>
                  <h5 className="card-text" style={{ color: "#575654" }}>
                    Mustapha Ahmed
                  </h5>
                </div>
              </div>
            </div>
          </div>

          <div
            className="card mb-3 "
            style={{
              maxWidth: "940px",
              borderRadius: "32px",
              background: "#F7F7F7",
              border: "none",
            }}
          >
            <div
              className="row g-0 d-flex align-items-center p-3"
              style={{ padding: "20px 112px 20px 20px" }}
            >
              {/* <div className="col-md-4">
                <img
                  src="/assets/images/common/testyImage3.svg"
                  className="img-fluid rounded-start w-100"
                  alt="..."
                />
              </div> */}
              <div className="col-md-7">
                <div className="card-body p-md-3">
                  <img
                    src="/assets/images/common/testIcon.svg"
                    alt="test3"
                    loading="lazy"
                  />
                  <h6 className="card-text">
                    {" "}
                    Worried you might not get the right loan for your dream
                    school? Penaid is here for you. We aim to provide the.
                    Worried you might not get the right loan for your dream
                    school? Penaid is here for you. We aim to provide the{" "}
                  </h6>
                  <h5 className="card-text" style={{ color: "#575654" }}>
                    Kolapo Adejola
                  </h5>
                </div>
              </div>
            </div>
          </div>

          {/* read more */}
          <div className={gblStyle.read}>
            Read More
            <img
              src="/assets/images/common/iconArrow.svg"
              alt="arrow"
              loading="lazy"
            />
          </div>
        </Col>

        <Row className="d-flex flex-row align-items-center mt-5 gap-3">
          <Col>
            <img src="/assets/images/common/A1.svg" alt="A1" loading="lazy" />
          </Col>

          <Col>
            {" "}
            <img src="/assets/images/common/A2.svg" alt="A2" loading="lazy" />
          </Col>

          <Col>
            <img src="/assets/images/common/A3.svg" alt="A3" loading="lazy" />
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Testimonials;
