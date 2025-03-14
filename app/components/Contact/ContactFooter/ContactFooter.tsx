/* eslint-disable @next/next/no-img-element */
import React from "react";
import styles from "./ContactFooter.module.css";
// import facebook from "../../../../public/assets/images/socials/facebook.svg";
// import linkedin from "../../../../public/assets/images/socials/linkedin.svg";
// import instagram from "../../../../public/assets/images/socials/instagram.svg";
// import twitter from "../../../../public/assets/images/socials/twitter.svg";

import img from "next/image";
import { Container } from "react-bootstrap";
import Link from "next/link";

const {
  footerHeader,
  socialIcons,
  socialIcon,
  footerBody,
  footerBody2,
  footerTxt,
  social,
  sectionCt,
  social2,
  footerBody3,
  addressLayer,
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
                <Link href="https://www.linkedin.com/company/penaid-limited/">
                  <img
                    src={"/assets/images/socials/linkedin.svg"}
                    alt="LinkedIn"
                    className={socialIcon}
                  />
                </Link>

                <Link href="https://twitter.com/penaidltd">
                  <img
                    src={"/assets/images/socials/twitter.svg"}
                    alt="Twitter"
                    className={socialIcon}
                  />
                </Link>

                <Link href="https://www.instagram.com/penaidltd/">
                  <img
                    src={"/assets/images/socials/instagram.svg"}
                    alt="Instagram"
                    className={socialIcon}
                  />
                </Link>

                <Link href="https://web.facebook.com/penaidltd">
                  <img
                    src={"/assets/images/socials/facebook.svg"}
                    alt="Facebook"
                    className={socialIcon}
                  />
                </Link>
              </div>
            </div>
            <div className="col-6 col-md-12">
              <h2 className={`${footerHeader} mt-md-5`}>Email</h2>
              <p className={footerBody}>customerservice@penaid.ng</p>
            </div>
          </div>
        </div>

        <div className={`col-sm-9 ${addressLayer}`}>
          <div className={` ${social}`}>
            <h2 className={`${footerHeader}`}>Lagos Office</h2>
            <p className={footerBody}>
              10, Bode Thomas Street, Surulere, Lagos Nigeria
            </p>

            <p className={`${footerTxt} mt-2`}>
              07000611003, 08137671037<em>- WhatsApp Only</em>
            </p>
          </div>
          <div className={` ${social} ${social2}`}>
            <h2 className={`${footerHeader}`}>Oyo Office</h2>
            <p className={footerBody2}>
              3B, Aare Avenue, Opp Mosh Pharmacy New Bodija, Ibadan, Oyo,
              Nigeria.
            </p>

            <p className={`${footerTxt} mt-2`}>
              07000611003, 08137671037<em>- WhatsApp Only</em>
            </p>
          </div>

          <div className={`${social}`}>
            <h2 className={`${footerHeader}`}>Port Harcourt Office</h2>
            <p className={footerBody3}>
              13 G.U Ake Eliozu road beside Benita Oil and Gas Filling Station,
              Eliozu Port Harcourt, Rivers State, Nigeria.{" "}
            </p>

            <p className={`${footerTxt} mt-2`}>
              07000611003, 08137671037<em>- WhatsApp Only</em>
            </p>
          </div>

          <div className={` ${social}`}>
            <h2 className={`${footerHeader}`}>Niger Office</h2>
            <p className={footerBody}>
              Room 23, Nulge Complex, Opposite Access Bank Tunga, Minna Niger,
              Nigeria.
            </p>

            <p className={`${footerTxt} mt-2`}>
              07000611003, 08137671037<em>- WhatsApp Only</em>
            </p>
          </div>
          <div className={` ${social} ${social2}`}>
            <h2 className={`${footerHeader}`}>Ogun Office</h2>
            <p className={footerBody2}>
              3 Lalubu road, Okeilowo Ibara, beside MTN office, Abeokuta Ogun,
              Nigeria.
            </p>

            <p className={`${footerTxt} mt-2`}>
              07000611003, 08137671037<em>- WhatsApp Only</em>
            </p>
          </div>

          <div className={`${social}`}>
            <h2 className={`${footerHeader}`}>Kogi Office</h2>
            <p className={footerBody3}>
              Baptist Church plaza Crowther Lokoja, Kogi, Nigeria.
            </p>

            <p className={`${footerTxt} mt-2`}>
              07000611003, 08137671037<em>- WhatsApp Only</em>
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ContactFooter;
