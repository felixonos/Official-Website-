"use client";

import React, { useState } from "react";
import { AiFillMinusCircle, AiFillPlusCircle } from "react-icons/ai";
import {
  Container,
  Row,
  Col,
  Accordion,
  Button,
  Card,
  Tab,
  Tabs,
} from "react-bootstrap";
import "./Faq.css";
import { studentFAQs } from "./student";
import { pensionerFAQs } from "./pensioners";
import gbStyle from "../common.module.css";
import styles from "./Faq.module.css";
import { useRouter } from "next/navigation";
const {
  faqTitleDetails,
  fontStyle,
  customRight,
  faqFooterMargin,
  haveAQuestion,
  reachOutText,
} = styles;

const FaqBlock = ({
  showTabs = true,
  showHeader = true,
  showFooter = true,
}) => {
  const [activeTab, setActiveTab] = useState("pensioners");
  const [openItem, setOpenItem] = useState("0"); // Initially, open the first item
  const route = useRouter();

  const contactUs = () => {
    route.push("/contact");
  };

  return (
    <Container>
      {showHeader && (
        <div className={faqTitleDetails}>
          <Row className="justify-content-center">
            <Col
              xs={12}
              md={8}
              className="d-flex flex-column justify-content-center align-items-center"
            >
              <h1 className="faq">FAQs</h1>
              <h4 className={`${fontStyle} faqSubTitle`}>
                We have answered any questions that you may have. If there are
                more, Please reach out to us.
              </h4>
            </Col>
          </Row>
          <img
            src="/assets/images/faq/faq-wavy.svg"
            className={`${customRight} position-absolute d-none d-md-block`}
            alt="wave icon"
            loading="lazy"
          />
        </div>
      )}

      <Row>
        {showTabs && (
          <Col md={3}>
            <div className="tabs-container">
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => (k ? setActiveTab(k) : void 0)}
                className=""
              >
                <Tab
                  eventKey="pensioners"
                  title={
                    <>
                      <img
                        className="d-block d-md-none"
                        src={
                          activeTab === "pensioners"
                            ? "/public/assets/images/faq/mobileuser-active.svg"
                            : "/assets/images/faq/user-not-active.svg"
                        }
                        alt="pensioners"
                        loading="lazy"
                      />
                      <img
                        className="d-none d-md-block"
                        src={
                          activeTab === "pensioners"
                            ? "/public/assets/images/faq/user-active.svg"
                            : "/assets/images/faq/user-not-active.svg"
                        }
                        alt="pensioners"
                        loading="lazy"
                      />{" "}
                      Pensioner
                    </>
                  }
                ></Tab>
                <Tab
                  eventKey="students"
                  title={
                    <>
                      <img
                        className="d-block d-md-none"
                        src={
                          activeTab === "students"
                            ? "/public/assets/images/faq/mobilegraduation-cap-active.svg"
                            : "/assets/images/faq/graduation-cap-not-active.svg"
                        }
                        alt="students"
                        loading="lazy"
                      />
                      <img
                        className="d-none d-md-block"
                        src={
                          activeTab === "students"
                            ? "/public/assets/images/faq/graduation-cap-active.svg"
                            : "/assets/images/faq/graduation-cap-not-active.svg"
                        }
                        alt="students"
                        loading="lazy"
                      />
                      Students
                    </>
                  }
                ></Tab>
              </Tabs>
            </div>
          </Col>
        )}

        <Col md={showTabs ? 9 : 12} className={showTabs ? "" : "mx-auto"}>
          <div className="accordion-container">
            <Accordion defaultActiveKey={openItem}>
              {activeTab === "pensioners" &&
                pensionerFAQs.map((faq, index) => (
                  <Accordion.Item
                    key={index}
                    eventKey={index.toString()}
                    className="accordion-item-custom"
                  >
                    <Accordion.Header
                      onClick={() =>
                        setOpenItem(
                          openItem === index.toString() ? "" : index.toString()
                        )
                      }
                    >
                      <div className="d-flex justify-content-between align-items-start w-100 header-content">
                        <span style={{ width: "92%" }}>{faq.question}</span>
                        {openItem === index.toString() ? (
                          <AiFillMinusCircle className="icon-style" />
                        ) : (
                          <AiFillPlusCircle className="icon-style" />
                        )}
                      </div>
                    </Accordion.Header>
                    <Accordion.Body className="pt-0">
                      <span style={{ width: "92%" }}> {faq.answer}</span>
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
              {activeTab === "students" &&
                studentFAQs.map((faq, index) => (
                  <Accordion.Item
                    key={index}
                    eventKey={index.toString()}
                    className="accordion-item-custom"
                  >
                    <Accordion.Header
                      onClick={() =>
                        setOpenItem(
                          openItem === index.toString() ? "" : index.toString()
                        )
                      }
                    >
                      <div className="d-flex justify-content-between align-items-center w-100 header-content">
                        {faq.question}
                        {openItem === index.toString() ? (
                          <AiFillMinusCircle className="icon-style" />
                        ) : (
                          <AiFillPlusCircle className="icon-style" />
                        )}
                      </div>
                    </Accordion.Header>
                    <Accordion.Body className="pt-0">
                      {faq.answer}
                    </Accordion.Body>
                  </Accordion.Item>
                ))}
            </Accordion>
          </div>
        </Col>
      </Row>

      {showFooter && (
        <div
          className={`${faqFooterMargin} d-flex justify-content-center align-items-center`}
        >
          <Row className="w-100 justify-content-center align-items-center">
            <Col xs={12} md={8} lg={6} className="text-center">
              <h2 className="headerTitle">Still have questions?</h2>
              <p className={`${reachOutText} mx-auto`}>
                Reach out to us by clicking the button below.
              </p>
              <button
                onClick={contactUs}
                className={`penButton ${gbStyle.primaryButtonGradient} mx-auto mt-4 fw-bold`}
              >
                Contact Us
              </button>
            </Col>
          </Row>
        </div>
      )}
    </Container>
  );
};

export default FaqBlock;
