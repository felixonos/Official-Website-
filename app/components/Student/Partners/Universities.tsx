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
     <Container>
        <Row className={styles.imgRow1}>
          {
          item.map((value:any) => (
            <Col key={value.id} className={styles.img1Col}>
              <Image src={ value.img } alt="" />
              <div className={styles.imgItems}>
                <span className={styles.uniName}>{value.name}</span>
                <button className={styles.uniApplyBtn}>Apply</button>
              </div>
            </Col>
          ))
        }
        </Row>
      </Container>    
    </>
  );
}

export default Universities;
