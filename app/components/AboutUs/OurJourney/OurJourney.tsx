import React from 'react'
import styles from "./OurJourney.module.css";
import Image from "next/image";
import leftImage from "../../../../public/assets/images/aboutus/aboutUsImg1.svg";
import rightImage from "../../../../public/assets/images/aboutus/aboutUsImg2.svg";
import Icon1 from "../../../../public/assets/images/aboutus/Icon1.svg";
import Icon2 from "../../../../public/assets/images/aboutus/Icon2.svg";
function OurJourney() {
  return (
   <>
    <section>
            <div className={styles.leftIcon}>
                <Image src={Icon1} alt="" />
            </div>
            <div className={styles.rightIcon}>
                <Image src={Icon2} alt="" />
            </div>
        <div className={styles.ourJourneySection}>
           
            <div className={styles.ourJourneyTxtPart}>
                <button className={styles.btnLeft}>OUR JOURNEY</button>
                <span className={styles.bgTxt}>
                Since 2018, our mission has been to actively seek out underserved communities and provide them with social and economic safety nets. 
                </span>
                <span className={styles.smTxt}>We do this by providing free medical checkups, financial, business and health seminars as well as small loans of up to N1,000,000.</span>
            </div>
            <div className={styles.imgPart}>
                <Image width={738.726} height={492} src={leftImage} alt="" className={styles.Img}></Image>    
                <Image width={738.726} height={492} src={rightImage} alt="" className={styles.Img}></Image>    
            </div>
        </div>
    </section>
   </>
  )
}

export default OurJourney