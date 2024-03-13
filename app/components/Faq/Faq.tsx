"use client";

import React, { useEffect, useState } from "react";
import { AiFillMinusCircle, AiFillPlusCircle } from "react-icons/ai";
import { Container, Row, Col, Accordion, Tab, Tabs } from "react-bootstrap";
import "./Faq.css";
import { pensionerFAQs } from "./pensioners";
import gbStyle from "../common.module.css";
import styles from "./Faq.module.css";
import { useRouter } from "next/navigation";
import userService from "@/services/user";
import RoundLoader from "../Common/Loader/RoundLoader";
import plaFaq from "../../../public/assets/faqs/faq.json";
import slaFaq from "../../../public/assets/faqs/faq1.json";

const {
  faqTitleDetails,
  fontStyle,
  customRight,
  faqFooterMargin,
  haveAQuestion,
  reachOutText,
  loaderWrapper,
} = styles;

type FAQ = {
  id: string;
  title: string;
  description: string;
};
type FAQs = FAQ[];

const FaqBlock = ({
  showTabs = true,
  showHeader = true,
  showFooter = true,
}) => {
  const [activeTab, setActiveTab] = useState("pensioners");
  const [openItem, setOpenItem] = useState("0"); // Initially, open the first item

  const [studentsFAQs, setStudentFAQs] = useState<FAQs>([]);
  const [pensionersFAQs, setPensionersFAQs] = useState<FAQs>([]);

  const [isLoading, setIsLoading] = useState<[boolean, boolean]>([true, true]);

  const route = useRouter();

  useEffect(() => {
    const fetchFAQ = async () => {
      try {
        const studentFAQData = slaFaq as FAQs;
        const pensionersFAQData = plaFaq as FAQs;
        setStudentFAQs(studentFAQData);
        setPensionersFAQs(pensionersFAQData);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading((prev) => [false, false]);
        // setIsLoading((prev) => [prev[0], false]);
      }
    };
    fetchFAQ();
  }, []);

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
                onSelect={(k) => {
                  setActiveTab(k || "pensioners");
                }}
                className=""
              >
                <Tab
                  eventKey="pensioners"
                  title={
                    <>
                      <PensionerIcon active={activeTab === "pensioners"} />
                      Pensioner
                    </>
                  }
                ></Tab>
                <Tab
                  eventKey="students"
                  title={
                    <>
                      <StudentIcon active={activeTab === "students"} />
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
            {(isLoading[0] && activeTab === "pensioners") ||
            (isLoading[1] && activeTab === "students") ? (
              <div className={loaderWrapper}>
                <RoundLoader size={45} />
              </div>
            ) : (
              <Accordion defaultActiveKey={openItem}>
                {activeTab === "pensioners" &&
                  pensionersFAQs.map((faq, index) => (
                    <Accordion.Item
                    key={faq.id}
                    eventKey={faq.id}
                    className="accordion-item-custom"
                  >
                      <Accordion.Header
                        onClick={() =>
                          setOpenItem(openItem === faq.id ? "" : faq.id)
                        }
                      >
                       <div className="d-flex justify-content-between align-items-center w-100 header-content">
                          {faq.title}
                          {openItem === faq.id ? (
                            <AiFillMinusCircle className="icon-style" />
                          ) : (
                            <AiFillPlusCircle className="icon-style" />
                          )}
                        </div>
                      </Accordion.Header>
                      <Accordion.Body dangerouslySetInnerHTML={{__html: faq.description}} className="pt-0">
                        {/* {faq.description} */}
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}

                {activeTab === "students" &&
                  studentsFAQs.map((faq, index) => (
                    <Accordion.Item
                      key={faq.id}
                      eventKey={faq.id}
                      className="accordion-item-custom"
                    >
                      <Accordion.Header
                        onClick={() =>
                          setOpenItem(openItem === faq.id ? "" : faq.id)
                        }
                      >
                        <div className="d-flex justify-content-between align-items-center w-100 header-content">
                          {faq.title}
                          {openItem === faq.id ? (
                            <AiFillMinusCircle className="icon-style" />
                          ) : (
                            <AiFillPlusCircle className="icon-style" />
                          )}
                        </div>
                      </Accordion.Header>
                      <Accordion.Body className="pt-0">
                        {faq.description}
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}
              </Accordion>
            )}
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

type IconProps = {
  active: boolean;
};
const StudentIcon = ({ active }: IconProps) => {
  return (
    <svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.0248 13.5333C14.5831 13.1667 15.3164 13.5667 15.3164 14.2333V15.3083C15.3164 16.3667 14.4914 17.5 13.4998 17.8333L10.8414 18.7167C10.3748 18.875 9.61644 18.875 9.15811 18.7167L6.49977 17.8333C5.49977 17.5 4.68311 16.3667 4.68311 15.3083V14.225C4.68311 13.5667 5.41644 13.1667 5.96644 13.525L7.68311 14.6417C8.34144 15.0833 9.17477 15.3 10.0081 15.3C10.8414 15.3 11.6748 15.0833 12.3331 14.6417L14.0248 13.5333Z"
        fill={active ? "#54C174" : "#A9A8A8"}
      />
      <path
        d="M16.6498 5.88336L11.6581 2.60836C10.7581 2.0167 9.27477 2.0167 8.37477 2.60836L3.35811 5.88336C1.74977 6.92503 1.74977 9.28336 3.35811 10.3334L4.69144 11.2L8.37477 13.6C9.27477 14.1917 10.7581 14.1917 11.6581 13.6L15.3164 11.2L16.4581 10.45V13C16.4581 13.3417 16.7414 13.625 17.0831 13.625C17.4248 13.625 17.7081 13.3417 17.7081 13V8.90003C18.0414 7.82503 17.6998 6.57503 16.6498 5.88336Z"
        fill={active ? "#54C174" : "#A9A8A8"}
      />
    </svg>
  );
};
const PensionerIcon = ({ active }: IconProps) => {
  return (
    <svg
      width="20"
      height="21"
      viewBox="0 0 20 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.0002 10.5C12.3013 10.5 14.1668 8.63448 14.1668 6.33329C14.1668 4.03211 12.3013 2.16663 10.0002 2.16663C7.69898 2.16663 5.8335 4.03211 5.8335 6.33329C5.8335 8.63448 7.69898 10.5 10.0002 10.5Z"
        fill={active ? "#54C174" : "#A9A8A8"}
      />
      <path
        d="M9.9998 12.5834C5.8248 12.5834 2.4248 15.3834 2.4248 18.8334C2.4248 19.0667 2.60814 19.25 2.84147 19.25H17.1581C17.3915 19.25 17.5748 19.0667 17.5748 18.8334C17.5748 15.3834 14.1748 12.5834 9.9998 12.5834Z"
        fill={active ? "#54C174" : "#A9A8A8"}
      />
    </svg>
  );
};
