/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./Partners.module.css";
import gbStyle from "../../common.module.css";
import Link from "next/link";
import { Card } from "react-bootstrap";

type UniversityProps = {
  item: any;
};
const Universities: React.FC<UniversityProps> = ({ item }) => {
  return (
    <>
      <Row className="d-flex justify-content-center  align-item-center">
        {item.map((value: any) => (
          <Col
            key={value.id}
            xs={8}
            md={4}
            className={`${styles.mobileSize} d-flex justify-content-center`}
          >
            <Card className={styles.logCardStyle}>
              <div
                className={`${
                  value.id > 3
                    ? "mt-5"
                    : value.id >= 3
                    ? `${styles.logoMobile}`
                    : ""
                }`}
              >
                <img
                  src={`${value.imgSrc}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    padding: "10px 13px",
                  }}
                  className="d-inline rounded-3"
                  alt=""
                />
              </div>
              <Row className={styles.buttonElementMargin}>
                <Col xs={8} md={8}>
                  <span className={`${gbStyle.subtitleText} fw-bold`}>
                    {value.name}
                  </span>
                </Col>

                <Col xs={12} md={8}>
                  <Link
                    href={value.shareLink}
                    target="_blank"
                    className={`${styles.uniApplyLink} text-decoration-none`}
                  >
                    Apply Now
                  </Link>
                  <img
                    src="/assets/images/students/apply-arrow-right.svg"
                    alt=""
                  />
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default Universities;
