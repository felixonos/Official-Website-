'use client'

import React from 'react'
import {Container, Row, Col,Button, Card,} from 'react-bootstrap';
import Image from "next/image";
import styles from "./ExperienceRetirement.module.css";
import commonStyle from '../../common.module.css'


interface VideoCardProps {
  videoSrc: string;
  posterSrc: string;
  title: string;
  description: string;
}

const ExperienceRetirement: React.FC<VideoCardProps> = ({ videoSrc, posterSrc, title, description }) => {
  return (
    <Container>
      <Row className="justify-content-center mt-5">
            <div className="text-center">
                <div className={`${commonStyle.titleChip} ${commonStyle.green}`}>PENSIONERS</div>
                <h2 className={`${styles.txtWidth} mt-3 mx-auto `}>
                   Experience retirement on your terms. Get <em>pension</em> loans that empower you.
                </h2>
            </div>
        </Row>

         <Card className="border-0 mt-5">
            <Card.Header className="border-0 p-0">{title}</Card.Header>
            <Card.Body className="border-0 p-0">
              <video width="100%" controls poster={posterSrc}>
                <source src={videoSrc} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              <Card.Text className="mt-3">{description}</Card.Text>
            </Card.Body>
           </Card>
    </Container>
    
  )
}

export default ExperienceRetirement