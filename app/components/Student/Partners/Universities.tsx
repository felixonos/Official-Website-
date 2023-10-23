"use client";
import React from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "next/image";
import styles from "./Partners.module.css";
import gbStyle from "../../common.module.css";
import Link from "next/link";
import arrow from "../../../../public/assets/images/students/apply-arrow-right.svg";

function Universities({ item }: any) {
  return (
    <>
      <Row className="justify-content-md-center mt-5 align-item-center">
        {item.map((value: any) => (
          <Col key={value.id} xs={6} md={4} className="justify-content-md-center">
            <div className="text-center">
              <Image src={value.img} 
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
              <Link href="#" className={styles.uniApplyLink}>Apply</Link>
                <Image src={arrow} alt="" />
              </Col>
            </Row>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default Universities;
