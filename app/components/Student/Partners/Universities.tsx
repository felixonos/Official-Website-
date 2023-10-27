"use client";
import React from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./Partners.module.css";
import gbStyle from "../../common.module.css";
import Link from "next/link";

function Universities({ item }: any) {
  return (
    <>
      <Row className="justify-content-center  align-item-center">
        {item.map((value: any) => (
          <Col key={value.id} xs={6} md={4} className="justify-content-md-center">
            <div className={`text-center ${value.id > 3 ? 'mt-5' : value.id >=3 ?`${styles.logoMobile}`  :'' }`}>
              <img src={`${value.imgSrc}`} 
                  sizes="100vw"
                  style={{
                  width: '50%',
                  height: '100%',
                }}
              className="d-inline rounded-3" alt="" />
            </div>
            <Row className="text-center justify-content-center mt-4">
              <Col xs={12} md={8}>
              <span className={`${gbStyle.subtitleText} fw-bold lh-0`}>{value.name}</span>
              </Col>

              <Col xs={12} md={8}>
              <Link href="#" className={`${styles.uniApplyLink} text-decoration-none`}>Apply Now</Link>
                <img src="/assets/images/students/apply-arrow-right.svg" alt="" />
              </Col>
            </Row>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default Universities;
