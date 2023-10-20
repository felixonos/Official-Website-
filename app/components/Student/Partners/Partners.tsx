"use client";
import React, { useState } from "react";
import styles from "./Partners.module.css";
import Image from "next/image";
import stroke from "../../../../public/assets/images/students/studentAffordabelStroke.svg";
import UniversityList from "./UniversityList";
import Universities from "./Universities";
import { Card, Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";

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
        <Row className="justify-content-md-center text-center mt-5">
          <Col xs={12} md={12} className="text-md-left mb-3 mb-md-0"> 
            <Row className="text-center justify-content-center">
              <Col xs={12} md={2}>
              <span className={`${gbStyle.titleChipSmall} ${styles.ourPartnerHeader} justify-content-center mb-3`}>OUR PARTNERS</span>
              </Col>
            </Row>
            <div className="d-flex justify-content-center">
              <h2 className={styles.ourPartnerHeaderTxt}>
                Now you can touch your <em className={styles.dreamStyle}> dreams.</em> We are<br/>
                partners with leading institutions.
              </h2>
            </div>
          </Col>
        </Row>
        <Card className="mt-5 rounded-3">
        <Row className="text-center justify-content-center">
          <Col xs={12} md={9} className="text-md-left mt-5 mb-md-0">
            <form action="">
              <div className="mt-5 mb-5">
                <input
                  type="text"
                  placeholder="Search for an institution..."
                  onChange={(event) => filterUniversity(event.target.value)}
                  className={`${styles.formInput} form-control mb-5`}
                />
              </div>
            </form>
          </Col>
        </Row>
        <Universities item={universities} />
           <Row className="text-center mt-5 mb-5 justify-content-center">
            <Col xs={12} md={5} className="d-flex text-center  justify-content-center">
              <button className={`${gbStyle.primaryButtonGradient} mt-5 mb-5 penButton justify-content-center w-100`}>
                  See all institutions
              </button>
            </Col>
           </Row>
        </Card>
      </Container>
    </>
  );
}

export default PartnerSection;
