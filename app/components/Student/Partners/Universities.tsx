"use client";
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "next/image";
import styles from "./Partners.module.css";
import universityLogo6 from "../../../../public/assets/images/students/student_uni_logo6.svg";

function Universities({ item }: any) {
  return (
    <>
      <Row className="justify-content-md-center align-item-center">
        {item.map((value: any) => (
          <Col key={value.id} xs={6} md={4} className="justify-content-md-center">
            <div className="text-center">
              <Image src={value.img} className="d-inline" alt="" />
            </div>
            <div className={styles.imgItems}>
              <span className={styles.uniName}>{value.name}</span>
              <button className={styles.uniApplyBtn}>Apply</button>
            </div>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default Universities;
