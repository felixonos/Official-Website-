import React from 'react'
import { Container, Row, Col, Button} from 'react-bootstrap';
import badgeStyle from "../../Home/PensionVideoScreen/PensionVideoNew.module.css";
import gbStyle  from '../../common.module.css';
import styles from "./PensionerHero.module.css";

const PensionerHero = () => {
     return (
         <Container className={styles.pensionHeroSection}>
             <div className={styles.pensionHeroContent}>
                 <div>
                      <div className='d-flex justify-content-between mb-0'>
                        <p className={`${styles.homeChip}`}>
                            Now, pensioners can access affordable loans! 🥳
                         </p>
                        {/* <img src="/assets/images/common/Frame.svg"> */}
                     </div>
                    <h1 className={`text-start ${styles.fontProps} m-0 mb-3`}>Get instant loans from <span className={styles.textColorGradient}>₦100,000 to ₦1,000,000</span></h1>
                    <p className={`description ${styles.pWidth}`}>We provide social and economic safety nets to pensioners to help them achieve their life-long dreams.</p>
                     <button className={`${gbStyle.primaryButtonGradient} penButton fontWeight  ${styles.buttonProp}  d-none d-md-inline-block`}>
                        Get a Loan in Less than 5 minutes
                    </button>
                      {/* <button className={`${gbStyle.primaryButtonGradient} penButton d-md-none w-100 mx-auto d-block`}>
                        Get a Loan in Less than 5 minutes
                    </button> */}
                 </div>
                 <div className={`${styles.pensionHeroContentLeft}`}>
                     <img src="/assets/images/pensioners/pensioner-oldwoman.svg" alt="Pensioner" className={styles.backgroundImageContainer} />
                     <img src="/assets/images/pensioners/green-curvycircle.svg" alt="green curve" className={styles.greenImageCurve} />
                     <img src="/assets/images/pensioners/rectangular-star.svg" alt="star" className={styles.starImage} />
                     <img src="/assets/images/pensioners/pension-loancollected.svg" alt="star" className={styles.loanCollectedImage} />
                     <img src="/assets/images/pensioners/32percentimage.svg" alt="star" className={styles.percentImage} />
                 </div>
                 {/* <div className={`${styles.pensionHeroContentLeft} d-md-none w-100 mx-auto d-block`}>
                     <img src="/assets/images/pensioners/pensioner-hero.svg" alt="Pensioner" className={styles.backgroundImageContainer} />
                 </div> */}
             </div>
          
        </Container>
    );

}

export default PensionerHero