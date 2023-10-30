'use client'

import React from 'react'
import {Container, Row, Col,Button, Card,} from 'react-bootstrap';
import styles from "./ExperienceRetirement.module.css";
import commonStyle from '../../common.module.css'
import './ExperienceRetirement.css'

interface VideoCardProps {
  videoSrc: string;
}
const convertYouTubeUrl = (url: string) => {
  const videoId = url.split('v=')[1]?.split('&')[0];
  if (!videoId) return null;
  return `https://www.youtube.com/embed/${videoId}`;
};


const ExperienceRetirement: React.FC<VideoCardProps> = ({ videoSrc }) => {
  const processedVideoSrc :any= convertYouTubeUrl(videoSrc)
  return (
    <Container>
      <Row className="justify-content-center mt-5">
            <div className="text-center">
                <div className={`${commonStyle.titleChip} ${commonStyle.green}`}>PENSIONERS</div>
                <h2 className={`${styles.txtWidth} mt-3 mx-auto `}>
                   Experience retirement on your terms. Get <span className={`striker ${commonStyle.strokeTypeA}`}>pension</span>  loans that empower you.
                </h2>
                
            </div>
        </Row>

         <Card className="border-0 mt-5">
            <Card.Body className="border-0 p-0">
               <iframe
                  className= {styles.iframeHeight}
                  width="100%"
                  src={processedVideoSrc}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                ></iframe>
            </Card.Body>
           </Card>
    </Container>

  )
}

export default ExperienceRetirement