import React from "react";
import ContactForm from "./ContactForm";
import ContactStaticMap from "./ContactStaticMap";
import styles from "./Contact.module.css";
import { Container } from "react-bootstrap";
const { slider } = styles;

const ContactInforSlider = () => {
  return (
    <Container className="d-flex justify-content-center align-items-center ">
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
    </Container>
  );
};

export default ContactInforSlider;
