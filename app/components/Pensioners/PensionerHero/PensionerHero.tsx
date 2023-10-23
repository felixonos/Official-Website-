import React from 'react'
import { Container, Row, Col, Button} from 'react-bootstrap';
import styles from "./PensionerHero.module.css";
import badgeStyle from "../../Home/PensionVideoScreen/PensionVideoNew.module.css";
import Image from "next/image";
import gbStyle  from '../../common.module.css';
import pensionHeroWoman from "../../../../public/assets/images/pensioners/pensioner-hero.svg";

const PensionerHero = () => {
     return (
      <Container className={styles.pensionHeroSection}>
            <Row className="mb-4">
                <Col xs={12} md={7} className={styles.mbSize}>
                    <div className='d-flex justify-content-between'>

                        <p className={`${badgeStyle.homeChip} ${styles.chipPadding}`}> 
                            Now, pensioners can access affordable loans! 🥳 
                         </p>
                        {/* <Image src="/assets/images/common/Frame.svg"> */}
                     </div>
                     
                    <h1 className="text-start">Get instant loans from <span className={styles.textColorGradient}>₦100,000 to ₦1,000,000</span></h1>
                    <p className={`${styles.pWidth} description`}>We provide social and economic safety nets to pensioners to help them achieve their life-long dreams.</p>
                     <Button className={`${gbStyle.primaryButtonGradient} penButton  d-none d-md-inline-block`}>
                        Get a Loan in Less than 5 minutes
                    </Button>
                      <Button className={`${gbStyle.primaryButtonGradient} penButton d-md-none w-100 mx-auto d-block`}>
                        Get a Loan in Less than 5 minutes
                    </Button>
                </Col>
                <Col xs={12} md={5} className="">
                     <Image src={pensionHeroWoman} alt="Pensioner"  width={500} height={500} className='w-100 h-100' />
                </Col>
            </Row>
        </Container>
    );

}

export default PensionerHero