"use client";
import React, { useState } from "react";
import style from "./blog.module.css";
// import gbStyle from "../../common.module.css";
import gbStyle from "../common.module.css";
import { Card, Col, Row, Tab, Tabs } from "react-bootstrap";
import "./blog.css";

const Blog = () => {
  const [activateTab, setActivateTab] = useState("pensioners");

  return (
    <section className="container2">
      <Row className={style.pen_topdiv}>
        <Col xs={12} md={8} className={style.pen_bigtext}>
          <h2 className={style.typeColor}>Blog: all the fun stories... </h2>
          <p className="txt">All the stories right at your fingertips!</p>
        </Col>

        {/* search filter */}
        <Col xs={11} md={6} className="text-md-left mb-md-0">
          <form action="">
            <span className={style.iconContainer}>
              <img
                src="/assets/images/students/search-normal2.png"
                alt="search"
                loading="lazy"
              />
            </span>

            <div className={`${style.inputContainer}`}>
              <input
                type="text"
                placeholder="search for articles or videos"
                className={`${style.formInput} form-control mb-5`}
              />
            </div>
          </form>
        </Col>
      </Row>

      {/* Top story page */}
      <Row>
        <Col>
          <div className={style.topWrapper}>
            <h3 className={style.topStory}>Our Top Story</h3>
            <span className={style.imgWrap}>
              <img
                src="/assets/images/students/dotline.png"
                alt=""
                className={style.imgLine}
              />
            </span>
          </div>
        </Col>

        <Card style={{ border: "none" }} className={style.wrapperCont}>
          <img
            src="/assets/images/students/penaidDay.png"
            alt="article"
            loading="lazy"
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
            }}
          />

          <div className="d-inline-flex flex-column align-items-start gap-3 justify-content-center">
            <Col xs={12} md={12}>
              <div className={style.headCont}>
                <h2 className={style.headtxt}>Penaid Day</h2>
                <span>
                  <p className={style.date}>Oct 10th, 2023</p>
                </span>
              </div>
            </Col>

            <Col xs={12} md={10}>
              <h5 className={style.htxt}>
                We are developing a platform that enables Pensioners and
                Learners access affordable loans with ease.
              </h5>
            </Col>

            <Col xs={12} md={10}>
              <div className={style.p1}>
                We are currently engaged in the development of a specialized
                platform aimed at enhancing access to affordable loans for both
                Pensioners and Learners. Our platform is designed to simplify
                the loan application process, ensuring ease and convenience for
                individuals in these specific demographics. By leveraging
                innovative technology, we strive to create a seamless experience
                that prioritizes accessibility and affordability. Our goal is to
                empower Pensioners and Learners by providing them with financial
                opportunities that cater to their unique needs. Through this
                initiative, we aim to foster financial inclusion and contribute
                to the overall well-being of these communities.
              </div>
            </Col>

            <Col xs={12} md={3} className={style.view}>
              View full story
              <span>
                <img src="/assets/images/students/arrow1123.png" alt="icon" />
              </span>
            </Col>

            {/* <Row
              className="d-flex justify-content-between gap-5 "
              style={{ alignSelf: "normal" }}
            >

              <Col className={style.readDate}>May 30, 2023</Col>
            </Row> */}
          </div>
        </Card>
      </Row>

      <Tabs
        activeKey={activateTab}
        onSelect={(k: any) => setActivateTab(k)}
        id="loan-tabs"
        className={style.infoTabContainer}
      >
        <Tab eventKey="pensioners" title="Pensioners" className={style.courses}>
          <Pensioners />
        </Tab>

        <Tab eventKey="learners" title="Learners" className={style.about}>
          <Learners />
        </Tab>

        <Tab eventKey="articles" title="Articles" className={style.about}>
          <Articles />
        </Tab>
      </Tabs>
    </section>
  );
};

export default Blog;

const Pensioners = () => {
  return (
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
  );
};

const Learners = () => {
  return (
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
  );
};

const Articles = () => {
  return (
    <Row>
      {/* first step */}
      <Col xs={12} md={3} className="flex-grow-1">
        <Card style={{ border: "none" }} className={style.articleLayerSub}>
          {/* <img
            src="/assets/images/common/articleImage.svg"
            alt="article"
            loading="lazy"
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
            }}
          /> */}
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
              {/* <Col className={style.readDate}>May 30, 2023</Col> */}
            </Row>
          </div>
        </Card>
      </Col>

      {/* second step */}
      <Col xs={12} md={3} className="flex-grow-1">
        <Card style={{ border: "none" }} className={style.articleLayerSub}>
          {/* <img
            src="/assets/images/common/articleImage2.svg"
            alt="article2"
            sizes="100vw"
            loading="lazy"
            style={{
              width: "100%",
              height: "auto",
            }}
          /> */}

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
              {/* <Col className={style.readDate}>May 31, 2023</Col> */}
            </Row>
          </div>
        </Card>
      </Col>

      {/* last step */}
      <Col xs={12} md={3} className="flex-grow-1">
        <Card style={{ border: "none" }} className={style.articleLayerSub}>
          {/* <img
            src="/assets/images/common/articleImage3.svg"
            alt="article3"
            loading="lazy"
            sizes="100vw"
            style={{
              width: "100%",
              height: "auto",
            }}
          /> */}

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
              {/* <Col className={style.readDate}>May 31, 2023</Col> */}
            </Row>
          </div>
        </Card>
      </Col>
    </Row>
  );
};
