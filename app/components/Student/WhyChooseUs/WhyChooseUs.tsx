import React from 'react'
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import shape from "../../../../public/assets/images/students/studentShape.svg";
import stroke from "../../../../public/assets/images/students/studentAffordabelStroke.svg";
import studenCard1 from "../../../../public/assets/images/students/StudentCard1.svg";
import studenCard2 from "../../../../public/assets/images/students/StudentCard2.svg";
import studenCard3 from "../../../../public/assets/images/students/StudentCard3.svg";
import studenCard4 from "../../../../public/assets/images/students/StudentCard4.svg";
import studenCard5 from "../../../../public/assets/images/students/StudentCard5.svg";
import waveIcon from "../../../../public/assets/images/students/studentWYCUWave.svg";

import Image from "next/image";
import styles from "./WhyChooseUs.module.css";

function WhyChooseUs() {
  return (
    <>
     <section className={styles.whyChooseUs}>
        <div className={styles.whyChooseUsSection}>
          <div className={styles.fsIcons}>
            <Image className={styles.fsIcon} src={shape} alt="" />
          </div>
          <div className={styles.chooseUsHeader}>
          <div className={styles.headerIcon}><Image className={styles.waveIconSvg} src={waveIcon} alt="" /></div>
            <button className={styles.chooseUsBtn}>WHY CHOOSE US?</button>
            <span className={styles.chooseuUsTxt}>
            Here’s why we are the ultimate choice for <span className={styles.affordableStyle}>affordable</span> pension loans
            <Image  className={styles.strokeIcon} src={stroke} alt="" />
            </span>
          </div>
          <Container>  
          <div className={styles.whyChooseConatiner}>
            <Row className={styles.whyChooseUsRow}>
              <Col className={styles.whyChooseUsCol}>
                <div className={styles.whyColItems}>
                  <Image className={styles.cardImg} src={studenCard1} alt="" />
                </div>
              </Col>
              <Col className={styles.whyChooseUsCol}>
                <div className={styles.whyColItems}>
                  <Image className={styles.cardImg} src={studenCard2} alt="" />
                </div>
              </Col>
            </Row>
            <Row className={styles.whyChooseUsRow}>
              <Col className={styles.whyChooseUsCol}>
                <div className={styles.whyColItems}>
                  <Image className={styles.cardImg} src={studenCard3} alt="" />
                </div>
              </Col>
              <Col className={styles.whyChooseUsCol}>
                <div className={styles.whyColItems}>
                  <Image className={styles.cardImg} src={studenCard4} alt="" />
                </div>
              </Col>
            </Row>
            <Row className={styles.whyChooseUsRow}>
                
              <Col md={{ span: 6, offset: 3 }} className={styles.whyChooseUsCol}>
                <div className={styles.whyColItems}>
                  <Image className={styles.cardImg} src={studenCard5} alt="" />
                </div>
              </Col>
            </Row>
           </div>
          </Container>
        </div>  
      </section>
    </>
  )
}

export default WhyChooseUs