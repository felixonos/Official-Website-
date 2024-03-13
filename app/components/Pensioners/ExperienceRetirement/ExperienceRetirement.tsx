"use client";

import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import styles from "./ExperienceRetirement.module.css";
import commonStyle from "../../common.module.css";
import "./ExperienceRetirement.css";

// interface VideoCardProps {
//   videoSrc: string;
// }
// const convertYouTubeUrl = (url: string) => {
//   const videoId = url.split('v=')[1]?.split('&')[0];
//   if (!videoId) return null;
//   return `https://www.youtube.com/embed/${videoId}`;
// };

const ExperienceRetirement = () => {
  const processedVideoSrc = "https://www.youtube.com/embed/qonmqDJpptA";

  return (
    <Card
      className={`${styles.imgContainer} w-100 mt-md-5 border-0 mb-5 rounded-0`}
    >
      <Row className="d-flex justify-content-center">
        <Col className={styles.wrapperTxt}>
          <Col xs={12} md={8} className={styles.content}>
            <h2 className={`${styles.txtWidth} mt-3 mx-auto `}>
              No one loves pensioners like we do
            </h2>
          </Col>
          <Card className={`${styles.txtCont} border-0`}>i want this</Card>
          {/* </div> */}
        </Col>
      </Row>

      {/* <Card className="border-0 mt-5">
        <Card.Body className="border-0 p-0">
          <iframe
            className={styles.iframeHeight}
            width="100%"
            src={processedVideoSrc}
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </Card.Body>
      </Card> */}
    </Card>
  );
};

export default ExperienceRetirement;
