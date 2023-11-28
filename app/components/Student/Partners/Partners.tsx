/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import styles from "./Partners.module.css";
import Universities from "./Universities";
import { Col, Container, Row } from "react-bootstrap";
import gbStyle from "../../common.module.css";
import universityService from "@/services/University/universityService";
import RoundLoader from "./RoundLoader";

function PartnerSection() {
  const [universities, setUniversities] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAllUniversity = async () => {
    let resp = await universityService.listUniversities(false);
    let data = resp.data.items.map((item: any) => {
      return {
        ...item,
        id: item.id,
        name: item?.name?.toLowerCase()?.includes("penaid") ? "Other Institutions" : item.name,
        imgSrc: item.logo,
        btn: "Apply Now",
      };
    });
    // let data: any = []
    // for (const item of resp.data.items) {
    //   let payload = {
    //     id: item.id,
    //     name: item.name.includes("Penaid") ? "Other Institutions" : item.name,
    //     imgSrc: item.logo,
    //     btn: "Apply Now",
    //   };
    //   data.push(payload);
    // }
    if (data.length > 0) {
      setUniversities(data);
    }
    setIsLoading(false)
    console.log("universities", data);
  };

  useEffect(() => {
    setIsLoading(true)
    fetchAllUniversity();
  }, []);

  return (
    <>
      <Container className={styles.ourPartnerContainer}>
        <Row className="text-center justify-content-center">
          <Col xs={8} md={2}>
            <span
              className={`${gbStyle.titleChip} ${styles.titleChipExtra} d-flex justify-content-center mb-2 `}
            >
              OUR PARTNERS
            </span>
          </Col>
        </Row>
        <Row className="text-center justify-content-center">
          <Col xs={12} md={10} className="d-flex justify-content-center">
            <h2 className={`${styles.ourPartnerHeaderTxt} ${styles.headerMobile}`}>
              Now you can touch your{" "}
              <span className={`${styles.stroke} ${gbStyle.strokeColor}`}>dreams.</span> We are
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
                  className={`${styles.formInput} form-control mb-5`}
                />
                <span className={styles.iconContainer}>
                  <img src="/assets/images/students/search-normal.svg" alt="" />
                </span>
              </div>
            </form>
          </Col>
        </Row>
        {universities && <Universities item={universities} />}
        {isLoading && <RoundLoader />}
      </Container>
    </>
  );
}

export default PartnerSection;
