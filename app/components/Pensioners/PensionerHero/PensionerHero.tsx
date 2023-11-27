import React from 'react'
import { Container, Row, Col, Button} from 'react-bootstrap';
import badgeStyle from "../../Home/PensionVideoScreen/PensionVideoNew.module.css";
import gbStyle  from '../../common.module.css';
import styles from "./PensionerHero.module.css";

const PensionerHero = () => {
     return (
        //  <Container className={styles.pensionHeroSection}>
        //      <div className={styles.pensionHeroContent}>
        //          <div className={`${styles.rightHero}`}>
        //               <div className='d-flex justify-content-between mb-0'>
        //                 <p className={`${styles.homeChip}`}>
        //                     Now, pensioners can access affordable loans! 🥳
        //                  </p>
        //                  <img className={`${styles.greenStar}`} src="/assets/images/pensioners/long-star.svg"/>
        //              </div>
        //             <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>Get instant financing from<div className={styles.textColorGradient}>₦100,000 to ₦1,000,000</div></h1>
        //             <p className={`description ${styles.pWidth}`}>We provide social and economic safety nets to pensioners to help them achieve their life-long dreams.</p>
        //              <button className={`${gbStyle.primaryButtonGradient}  fontWeight  ${gbStyle.buttonProp}`}>
        //                 Get a Loan in Less than 5 minutes
        //             </button>
        //          </div>
        //          <div className={`${styles.pensionHeroContentLeft}`}> </div>
        //      </div>
          
        // </Container>
        <Container className={styles.pensionHeroSection}>
            <Row>
                <Col xs={12} md={7}>
                {/* Content and text go here */}
                <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>Get instant financing from<div className={styles.textColorGradient}>₦100,000 to ₦1,000,000</div></h1>
                <p className={`${styles.pWidth}`}>We provide social and economic safety nets to pensioners to help them achieve their life-long dreams.</p>
                <button className={`${gbStyle.buttonProp} ${styles.widthBtn}`}> Get a Loan in Less than 5 minutes </button>
                </Col>
                <Col xs={12} md={5} className="position-relative">
                    <div className={styles.imageContainer}></div>
                </Col>
            </Row>
    </Container>

    );

}

export default PensionerHero