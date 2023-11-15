"use client";
import React from "react";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./Partners.module.css";
import gbStyle from "../../common.module.css";
import Link from "next/link";
import { Card } from "react-bootstrap";

type UniversityProps = {
  item:any,
  showAll:boolean
}
const Universities:React.FC<UniversityProps> = ({ item,  showAll})=> {
  console.log("showAl Universities class",showAll);
  
  const nonPartnerLink = "https://edu.penaid.co/#/registration/select-user?shareId=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml2ZXJzaXR5SWQiOiI2NTIwMTdmZTMxYzU4YjNiNmRmY2I5NjYiLCJuYW1lIjoiUGVuYWlkIEVkdS1GaW5hbmNlICIsImlzRGVmYXVsdCI6dHJ1ZSwic2VsZlNwb25zb3JmbG93IjpmYWxzZSwic3BvbnNvclN0dWRlbnRmbG93Ijp0cnVlLCJpYXQiOjE2OTY2MDI0Mjl9.wd9eEGb50AoTM2e5f-ysSr05uY8WW5GSCzY7DdAoUAQ"
  const nexFordLink = "https://edu.penaid.co/#/registration/signup?shareId=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bml2ZXJzaXR5SWQiOiI2NDRiZWI1MGU3ZDgyYjAwMDg4YmYyYjQiLCJuYW1lIjoiTmV4Zm9yZCBVbml2ZXJzaXR5IiwiaXNEZWZhdWx0IjpmYWxzZSwic2VsZlNwb25zb3JmbG93IjpmYWxzZSwic3BvbnNvclN0dWRlbnRmbG93Ijp0cnVlLCJpYXQiOjE2OTY2MDE5MTR9.7nC5aG7P2u83V-JrmJe9x-twvxaKveHSf_O5Pf9aBJc"
 
 
  const universitiesToDisplay = showAll ? item : item.slice(0, 6);

  console.log("universitiesToDisplay",universitiesToDisplay, "showAll",showAll);
  
  return (
    <>
      <Row className="d-flex justify-content-center  align-item-center">
      
        {universitiesToDisplay.map((value: any) => (
          <Col key={value.id} xs={8} md={4} className={`${styles.mobileSize} d-flex justify-content-center`}>
          <Card className={styles.logCardStyle}>
            <div className={`${value.id > 3 ? 'mt-5' : value.id >=3 ?`${styles.logoMobile}`  :'' }`}>
              <img  src={`${value.imgSrc}`} 
                  style={{
                  width: '100%',
                  height: '100%',
                  padding:'10px 13px'
                }}
              className="d-inline rounded-3" alt="" />
            </div>
            <Row className={styles.buttonElementMargin}>
              <Col xs={8} md={8}>
              <span className={`${gbStyle.subtitleText} fw-bold`}>{value.name}</span>
              </Col>

              <Col xs={12} md={8}>
              <Link href={value.name.toLowerCase() === "nexford university" ? nexFordLink : nonPartnerLink} target="_blank" className={`${styles.uniApplyLink} text-decoration-none`}>Apply Now</Link>
                <img src="/assets/images/students/apply-arrow-right.svg" alt="" />
              </Col>
            </Row>
            </Card>
          </Col>
         
        ))}
      </Row>
    </>
  );
}

export default Universities;
