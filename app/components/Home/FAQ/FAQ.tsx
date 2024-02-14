"use client";
import { Card, Container } from "react-bootstrap";
import React from "react";
import FaqBlock from "../../Faq/Faq";
import { Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import style from "./FAQNew.module.css";
import gblStyle from "../../common.module.css";
import { useRouter } from "next/navigation";

const FAQ = () => {
  const route = useRouter();

  const contactUs = () => {
    route.push("/contact");
  };

  return (
    // <div>FAQ</div>
    <Container className={style.redStar}>
      <Row className={`${style.greenStar}`}>
        <Row className="d-flex flex-column align-items-center gap-3 mt-5">
          <Col
            xs={3}
            md={1}
            className={`${gblStyle.titleChip} ${gblStyle.grey}`}
          >
            FAQS
          </Col>
          <Col>
            {/* what customer say */}
            <h2 className="mb-4">What questions do you have?</h2>
          </Col>
        </Row>

        <Row className={style.faqBand}>
          <Col>
            <FaqBlock showTabs={false} showHeader={false} showFooter={false} />
          </Col>

          <Row className="d-flex justify-content-center mt-4">
            <Col xs={8} md={3}>
              <h6 className={style.moreQ}>
                More questions?{" "}
                <span className={style.contact} onClick={contactUs}>
                  Contact Us{" "}
                </span>
              </h6>
            </Col>
          </Row>
        </Row>
      </Row>
    </Container>
  );
};

export default FAQ;
