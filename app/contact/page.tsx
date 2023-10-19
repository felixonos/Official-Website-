import React from 'react'
import ContactHeading from '../components/Contact/ContactHeading';
import "./../font.css"
import ContactForm from '../components/Contact/ContactForm';
import ContactStaticMap from '../components/Contact/ContactStaticMap';
import ContactInforSlider from '../components/Contact/ContactInforSlider';

const Contact = () => {
  return (
    <main>
      <ContactHeading/>
    <ContactInforSlider/>
    <br/>
    </main>
  );
}

export default Contact