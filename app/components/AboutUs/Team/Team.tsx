import React from "react";
import Image from "next/image";
import styles from "./Team.module.css";
import teamMPImage1 from "../../../../public/assets/images/aboutus/aboutusImg5.svg";
import teamMPImage2 from "../../../../public/assets/images/aboutus/aboutusImg6.svg";
import teamMPImage3 from "../../../../public/assets/images/aboutus/aboutusImg7.svg";

function Team() {
  return (
    <>
      <section className={styles.teamMembers}>
        <div className={styles.teamMcontents}>
          <button className={styles.btnHeader}>THE TEAM</button>
          <div className={styles.imgSection}>
            <div className={styles.singleImage1}>
              <div className={styles.singleImageTxtBtn}>
                <button className={styles.btnImg1}>CEO</button>
                <span className={styles.imgTxt1}>Akinola Sowemimo</span>
              </div>
              <Image src={teamMPImage1} alt="" className={styles.imgPart} />
            </div>
            <div className={styles.singleImage}>
              <div className={styles.singleImageTxtBtn}>
                <button className={styles.btnImg2}>COO</button>
                <span className={styles.imgTxt1}>Eyitayo Kanadet</span>
              </div>
              <Image src={teamMPImage2} alt="" className={styles.imgPart} />
            </div>
            <div className={styles.singleImage}>
              <div className={styles.singleImageTxtBtn}>
                <button className={styles.btnImg3}>CTO</button>
                <span className={styles.imgTxt1}>Toheeb Ogunleye</span>
              </div>
              <Image src={teamMPImage3} alt="" className={styles.imgPart} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;
