/* eslint-disable @next/next/no-img-element */
import React from "react";
import styles from "./Contact.module.css";
const { contactFormMap } = styles;
const ContactStaticMap = () => {
  const mapUrl =
    "https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d4064332.327389055!2d2.5438755739224654!3d5.845119344344984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d4.8174104!2d7.0047966!4m5!1s0x103b8df3fe26a567%3A0xfffcd0efe70745e!2spenaid!3m2!1d6.4886459!2d3.3490642999999998!5e0!3m2!1sen!2sng!4v1697645831350!5m2!1sen!2sng";
  return (
    <div className="container d-flex justify-content-center align-items-center mt-5">
      {/* <div className={contactFormMap}> */}

      <iframe
        width="100%"
        height="600"
        scrolling="no"
        src="https://maps.google.com/maps?width=720&amp;height=600&amp;hl=en&amp;q=Penaid,%2010%20Bode%20Thomas%20Rd,%20Surulere,%20Lagos%20100001,%20Lagos+(Penaid)&amp;t=&amp;z=19&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
      >
      </iframe>
    </div>
  );
};

export default ContactStaticMap;
