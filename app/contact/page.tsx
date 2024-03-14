import React from "react";
import ContactHeading from "../components/Contact/ContactHeading/ContactHeading";
import "./../font.css";
import ContactForm from "../components/Contact/ContactForm";
import ContactStaticMap from "../components/Contact/ContactStaticMap";
import ContactInforSlider from "../components/Contact/ContactInforSlider";
import ContactFooter from "../components/Contact/ContactFooter/ContactFooter";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Us",
};
const Contact = () => {
  return (
    <main>
      <ContactHeading />
      <ContactInforSlider />
      <ContactFooter />
      <br />
    </main>
  );
};

export default Contact;
