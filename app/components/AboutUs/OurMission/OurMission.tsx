import React from 'react';
import Image from "next/image";
import Image3 from "../../../../public/assets/images/aboutus/aboutusImg3.svg";
import Image4 from "../../../../public/assets/images/aboutus/aboutusImg4.svg";
import icon1 from "../../../../public/assets/images/aboutus/aboutusIcon1.svg";
import icon2 from "../../../../public/assets/images/aboutus/aboutusIcon2.svg";
import icon3 from "../../../../public/assets/images/aboutus/aboutusIcon3.svg";
import styles from "./OurMission.module.css";

function OurMission() {
  return (
    <>
    <section>
        <div className={styles.ourMissionSection}>
            <div className={styles.ourMssionHeaderPart}>
                <button className={styles.btnHeader}>OUR MISSION</button>
                <span className={styles.headerTxt}>Where we are going</span>
                <div className={styles.headerIcons}>
                    <Image src={icon1} alt=""/>
                    <Image src={icon2} alt=""/>
                    <Image src={icon3} alt=""/>
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.firstContent}>
                    <span className={styles.frstContentTxt}>
                        We hope to become the most impactful specialist consumer 
                        lender in West Africa by providing best-in-class products and services 
                        to underserved segments of the economy via direct retail lending and strategic partnerships
                    </span>
                    <Image src={Image3} className={styles.contentImg} alt=""/>
                </div>
                <div className={styles.middleIcons}>
                    <Image src={icon1} alt=""/>
                    <Image src={icon2} alt=""/>
                    <Image src={icon3} alt=""/>
                </div>
                <div className={styles.secondContent}>
                    <Image src={Image4} className={styles.contentImg} alt=""/>
                    <span className={styles.secondContentTxt}>
                        We aim to provide tangible support to pensioners, 
                        students and underserved communities in Nigeria, Africa and other continents.
                    </span>
                </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default OurMission