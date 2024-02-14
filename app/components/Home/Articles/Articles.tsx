/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Card, Col, Row } from "react-bootstrap";
import { Container } from "react-bootstrap";
import style from "./ArticlesNew.module.css";
import gbStyle from "../../common.module.css";

const Articles = () => {
  return (
    // <div>Articles</div>
    <Container style={{ marginTop: "115px" }}>
      <Row className={style.pen_topdiv}>
        <Col xs={12} md={8} className={style.pen_bigtext}>
          <h2 className="text-start">
            More from <span className={gbStyle.typeColor}>Penaid </span>
          </h2>
        </Col>

        <Col xs={12} md={5} className={style.threeIcons}>
          <div className={style.point}>
            <h6 className={`${style.cl} d-none d-md-block`}>
              {" "}
              See all{" "}
              <span>
                <img
                  src="/assets/images/common/ion_arrow-forward.svg"
                  alt="arrow"
                  loading="lazy"
                />
              </span>
            </h6>
          </div>
        </Col>
      </Row>

      <Row className={style.articleLayer}>
        {/* first step */}
        <Col xs={12} md={3} className="flex-grow-1">
          <Card style={{ border: "none" }}>
            <img
              src="/assets/images/common/articleImage.svg"
              alt="article"
              loading="lazy"
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
            <div className="d-inline-flex flex-column align-items-start gap-2">
              <h5>
                Penaid launched SLA in Q3 2023 to provide affordable loan to
                Students
              </h5>

              <div className={gbStyle.p1}>
                {" "}
                Worried you might not get the right loan for your dream school?
                Penaid is here for you. We aim to provide the{" "}
              </div>

              <Row
                className="d-flex justify-content-between gap-5 "
                style={{ alignSelf: "normal" }}
              >
                <Col className={gbStyle.readMore}>Read More</Col>
                <Col className={style.readDate}>May 30, 2023</Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* second step */}
        <Col xs={12} md={3} className="flex-grow-1">
          <Card style={{ border: "none" }}>
            <img
              src="/assets/images/common/articleImage2.svg"
              alt="article2"
              sizes="100vw"
              loading="lazy"
              style={{
                width: "100%",
                height: "auto",
              }}
            />

            <div className="d-inline-flex flex-column align-items-start gap-2">
              <h5>
                Penaid launched SLA in Q3 2023 to provide affordable loan to
                Students{" "}
              </h5>

              <div className={gbStyle.p1}>
                Worried you might not get the right loan for your dream school?
                Penaid is here for you. We aim to provide the{" "}
              </div>

              <Row
                className="d-flex justify-content-between gap-5 "
                style={{ alignSelf: "normal" }}
              >
                <Col className={gbStyle.readMore}>Read More</Col>
                <Col className={style.readDate}>May 31, 2023</Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* last step */}
        <Col xs={12} md={3} className="flex-grow-1">
          <Card style={{ border: "none" }}>
            <img
              src="/assets/images/common/articleImage3.svg"
              alt="article3"
              loading="lazy"
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />

            <div className="d-inline-flex flex-column align-items-start gap-2">
              <h5>
                Penaid launched SLA in Q3 2023 to provide affordable loan to
                Students{" "}
              </h5>

              <div className={gbStyle.p1}>
                Worried you might not get the right loan for your dream school?
                Penaid is here for you. We aim to provide the{" "}
              </div>

              <Row
                className="d-flex justify-content-between gap-5 "
                style={{ alignSelf: "normal" }}
              >
                <Col className={gbStyle.readMore}>Read More</Col>
                <Col className={style.readDate}>May 31, 2023</Col>
              </Row>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Articles;
