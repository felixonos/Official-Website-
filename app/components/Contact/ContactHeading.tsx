/* eslint-disable @next/next/no-img-element */
import React from "react";
import styles from "./Contact.module.css";
const { contactheaderh1, contactheaderp, imageIcon, mainContainerContact } = styles;

import Image from "next/image";
const ContactHeading = () => {
  return (
    <>
      <div className={`row ${mainContainerContact}`}>
        <div className="col-2">
          <img
            className={`${imageIcon} d-none d-lg-block`}
            src="/assets/images/contact/Vector.png"
            alt=""
          />
        </div>
        <div className="col-8">
          <h1 className={`text-center ${contactheaderh1}`}>Contact us</h1>
          <p className={`text-center ${contactheaderp}`}>
            We are ready to attend to your concerns anytime
          </p>
        </div>
        <div className="col-2"></div>
      </div>
    </>
  );
};

export default ContactHeading;
