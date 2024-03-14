"use client";
import React from "react";
import styles from "./ExperienceRetirement.module.css";

const ExperienceRetirement = () => {
  return (
    <section className={styles.wrapper}>
      <div className={`container2 ${styles.container}`}>
        <h2 className={styles.title}>No one loves pensioners like we do</h2>

        <div className={styles.innerBox}>
          <p className={styles.text}>
            No one understands the needs of pensioners quite like us. Our
            commitment to providing financial support to retirees without the
            hassle. With Padi, pensioners find reliable assistance, minimal
            interest rates, and a team dedicated to their well-being. Let us be
            your trusted companion through retirement.
          </p>
        </div>
      </div>
    </section>
  );
  // return (
  //   <section
  //     className={`${styles.imgContainer}  mt-md-5 border-0 mb-5 rounded-0`}
  //   >
  //     <div className="container2">
  //       <Row className="d-flex justify-content-center">
  //         <Col className={styles.wrapperTxt}>
  //           <Col xs={12} md={8} className={styles.content}>
  //             <h2 className={`${styles.txtWidth} mt-3 mx-auto `}>
  //               No one loves pensioners like we do
  //             </h2>
  //           </Col>
  //           <div className={`${styles.txtCont} border-0`}>
  //             <p className={styles.txt}>
  //               No one understands the needs of pensioners quite like us. Our
  //               commitment to providing financial support to retirees without
  //               the hassle. With Padi, pensioners find reliable assistance,
  //               minimal interest rates, and a team dedicated to their
  //               well-being. Let us be your trusted companion through retirement.
  //             </p>
  //           </div>
  //         </Col>
  //       </Row>
  //     </div>
  //   </section>
  // );
};

export default ExperienceRetirement;
