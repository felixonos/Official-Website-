"use client";
import React, { useState } from 'react'
import styles from './Partners.module.css';
import Image from "next/image";
import stroke from "../../../../public/assets/images/students/studentAffordabelStroke.svg";
import UniversityList from "./UniversityList";
import Universities from './Universities';

function PartnerSection() {
    const [universities, setUniversities] = useState(UniversityList);

    const filterUniversity = (universityName: any) => {      
        if (!universityName) {
          setUniversities(UniversityList);
        } else {
            const universities = UniversityList.filter((value) =>
            value.name.toLowerCase().includes(universityName.toLowerCase())
          )
          if (universities.length > 0) {
            setUniversities(universities);
          } else {
            setUniversities(UniversityList);
          }
        }
      };      
      
  return (
    <>
     <section className={styles.section2}>
          <div className={styles.ourPartnersSections}>
            <button className={styles.ourPartnerBtn}>OUR PARTNERS</button>
            <h1 className={styles.ourPartnerHeaderTxt}>
              Now you can touch your <span className={styles.dreamSmtext}>dreams.</span> We are partners with leading
              institutions.
              <Image  className={styles.strokeIcon} src={stroke} alt="" />
            </h1>
            <form action="">
              <div className={styles.formGroup}>
                <input type="text" onChange={(event)=> filterUniversity(event.target.value)} className={styles.formControls} />
              </div>
            </form>
            <div className={styles.universityList}>
                <Universities item={universities} />
              <div className={styles.seeMore}>
                <button className={styles.seeMoreUniBtn}>
                  See all institutions
                </button>
              </div>
            </div>
          </div>
        </section>
    </>
  )
}

export default PartnerSection