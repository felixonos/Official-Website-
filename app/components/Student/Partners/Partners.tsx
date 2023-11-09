"use client";
import React, { useState } from "react";
import styles from "./Partners.module.css";
import UniversityList from "./UniversityList";
import Universities from "./Universities";
import {  Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";

function PartnerSection() {
  const [universities, setUniversities] = useState(UniversityList);
  const [showAll, setShowAll] = useState(false);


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

  const showAllUniversities = () => {
    console.log("showAll",showAll);
    setShowAll(!showAll);
  }

  return (
    <>
      <Container className={styles.ourPartnerContainer}>
      <Row className="text-center justify-content-center">
              <Col xs={8} md={2}>
                <span className={`${gbStyle.titleChip} ${styles.titleChipExtra} d-flex justify-content-center mb-2 `}>OUR PARTNERS</span>
              </Col>
      </Row>
        <Row className="text-center justify-content-center">
          <Col  xs={12} md={10} className="d-flex justify-content-center">
            <h2 className={`${styles.ourPartnerHeaderTxt} ${styles.headerMobile}`}>
                Now you can touch your <span className={`${styles.stroke} ${gbStyle.strokeColor}`}>dreams.</span> We are
                partners with leading institutions.
              </h2>
            </Col>
        </Row>
        <Row className={`${styles.listUniSection} text-center justify-content-center`}>
          <Col xs={11} md={9} className="text-md-left mb-md-0">
            <form action="">
              <div className={`${styles.inputContainer}`}>
                <input
                  type="text"
                  placeholder="Search for an institution..."
                  onChange={(event) => filterUniversity(event.target.value)}
                  className={`${styles.formInput} form-control mb-5`}
                />
                <span className={styles.iconContainer}>
                  <img src="/assets/images/students/search-normal.svg" alt="" />
                </span>
              </div>
            </form>
          </Col>
        </Row>
        <Universities item={universities} showAll={showAll} />
           <Row className={`${styles.bottomSection} text-center justify-content-center`}>
            <Col xs={10} md={5} className="d-flex text-center  justify-content-center">
              <button onClick={showAllUniversities} className={`${gbStyle.primaryButtonGradient} ${styles.btnMobileView}  penButton justify-content-center w-100`}>
                  See all institutions
                  <img
                    src="/assets/images/students/ion_arrow-forward.svg"
                    className={styles.iconMobile}
                    alt=""
                   />

              </button>
            </Col>
           </Row>
      </Container>
    </>
  );
}

export default PartnerSection;
