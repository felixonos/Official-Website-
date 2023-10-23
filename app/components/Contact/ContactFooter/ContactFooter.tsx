import React from "react";
import styles from "./ContactFooter.module.css";
import facebook from "../../../../public/assets/images/socials/facebook.svg";
import linkedin from "../../../../public/assets/images/socials/linkedin.svg";
import instagram from "../../../../public/assets/images/socials/instagram.svg";
import twitter from "../../../../public/assets/images/socials/twitter.svg";
import Image from "next/image";
import { Container } from "react-bootstrap/lib/Tab";

const {
  footerHeader,
  socialIcons,
  socialIcon,
  footerBody,
  footerBody2,
  social,
  sectionCt,
  social2,
} = styles;
const ContactFooter = () => {
  return (
    <Container className={sectionCt}>
      <div className={`row `}>
        <div className={`col-sm-3 ${social}`}>
          <div className="row">
            <div className="col-6 col-md-12">
              <h2 className={` ${footerHeader}`}>Social Media</h2>
              <div className={` ${socialIcons}`}>
                <Image src={linkedin} alt="LinkedIn" className={socialIcon} />
                <Image src={twitter} alt="Twitter" className={socialIcon} />
                <Image src={instagram} alt="Instagram" className={socialIcon} />
                <Image src={facebook} alt="Facebook" className={socialIcon} />
              </div>
            </div>
            <div className="col-6 col-md-12">
              <h2 className={`${footerHeader} mt-md-5`}>Email</h2>
              <p className={footerBody}>customerservice@penaid.ng</p>
            </div>
          </div>
        </div>
        <div className={`col-sm-2 ${social}`}>
          <h2 className={`${footerHeader}`}>Lagos Office</h2>
          <p className={footerBody}>10, Bode Thomas Street, Surulere, Lagos Nigeria</p>

          <p className={`${footerBody} mt-2`}>08137671037</p>
        </div>
        <div className={`col-sm-4 ${social} ${social2}`}>
          <h2 className={`${footerHeader}`}>Oyo Office</h2>
          <p className={footerBody2}>
            3B, Aare Avenue, Opp Mosh Pharmacy New Bodija, Ibadan, Oyo, Nigeria.
          </p>

          <p className={`${footerBody} mt-2`}>07034072244</p>
        </div>
        <div className={`col-sm-3 ${social}`}>
          <h2 className={`${footerHeader}`}>Port Harcourt Office</h2>
          <p className={footerBody2}>
            13 G.U Ake Eliozu road beside Benita Oil and Gas Filling Station, Eliozu Port Harcourt,
            Rivers State, Nigeria.{" "}
          </p>

          <p className={`${footerBody} mt-2`}>01-4544827</p>
        </div>
      </div>
    </Container>
  );
};

export default ContactFooter;
