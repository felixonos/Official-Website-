"use client";
import React, { useState } from "react";
import styles from "./Partners.module.css";
import Image from "next/image";
import stroke from "../../../../public/assets/images/students/studentAffordabelStroke.svg";
import UniversityList from "./UniversityList";
import Universities from "./Universities";
import { Col, Container, Row } from "react-bootstrap";

function PartnerSection() {
  const [universities, setUniversities] = useState(UniversityList);

  const filterUniversity = (universityName: any) => {
    if (!universityName) {
      setUniversities(UniversityList);
    } else {
      const universities = UniversityList.filter((value) =>
        value.name.toLowerCase().includes(universityName.toLowerCase())
      );
      if (universities.length > 0) {
        setUniversities(universities);
      } else {
        setUniversities(UniversityList);
      }
    }
  };

  return (
    <>
      <Container>
        <Row className="justify-content-md-center text-center mt-10">
          <Col xs={12} md={12} className="text-md-left mb-3 mb-md-0"> 
            <button className={styles.ourPartnerBtn}>OUR PARTNERS</button>
            <div className="headeTxt d-flex justify-content-center">
              <h1 className={styles.ourPartnerHeaderTxt}>
                Now you can touch your{" "}
                <span className={styles.dreamSmtext}>dreams.</span> We are<br/>
                partners with leading institutions.
                <Image className={styles.strokeIcon} src={stroke} alt="" />
              </h1>
            </div>
          </Col>
        </Row>
        <Row className="justify-content-md-center">
          <Col className="text-md-left mb-3 mb-md-0">
            <form action="">
              <div className={styles.formInput}>
                <input
                  type="text"
                  onChange={(event) => filterUniversity(event.target.value)}
                  className={styles.formControls}
                />
              </div>
            </form>
          </Col>
        </Row>

            {/* <div className={styles.universityList}> */}
            <Universities item={universities} />
            <div className={styles.seeMore}>
              <button className={styles.seeMoreUniBtn}>
                See all institutions
              </button>
            </div>
            {/* </div> */}
      </Container>
    </>
  );
}

export default PartnerSection;
