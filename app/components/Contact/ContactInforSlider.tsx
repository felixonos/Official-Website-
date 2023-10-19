import React from "react";
import ContactForm from "./ContactForm";
import ContactStaticMap from "./ContactStaticMap";
import styles from "./Contact.module.css";
const { slider } = styles;

const ContactInforSlider = () => {
  return (
    <div className="container-fluid d-flex justify-content-center align-items-center ">
      <div className={`row ${slider}`}>
        <div className="col-sm-6">
          <ContactStaticMap />
        </div>
        <div className="col-sm-6">
          <ContactForm />
        </div>
      </div>
      <br />
      <br />
    </div>
  );
};

export default ContactInforSlider;
