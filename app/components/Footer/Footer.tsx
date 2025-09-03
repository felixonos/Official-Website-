"use client";
import React from "react";
import "./Footer.css";
import Link from "next/link";
import gbStyle from "../common.module.css";
import styles from "./Footer.module.css";
import { Container, Row, Col } from "react-bootstrap";
import { usePathname } from "next/navigation";
import ChatWidget from "../ChatWidget/ChatWidget";

const Footer = () => {
  const pathname = usePathname();

  return (
    <Container>
      <ChatWidget />
      <Row className="justify-content-between">
        <Col xs={12} md={3} className="text-md-left mb-3 mb-md-0">
          <Link href="/">
            {/* <img
              className={gbStyle.pointer}
              src="/assets/images/logo.png"
              width={120}
              alt="Penaid logo"
            /> */}
            <h2 className="headerText">Atlast</h2>
          </Link>
          <p className="para-width">
            From sleek tinted glasses for your ride to professional landscaping
            and grass clearing services, we deliver quality, convenience, and
            care to your lifestyle.
          </p>
          <div className="social-icons">
            <Link href="/">
              <img
                src="/assets/images/socials/linkedin.svg"
                alt="LinkedIn"
                className="mr-2"
              />
            </Link>

            <Link href="/">
              <img
                src="/assets/images/socials/twitter.svg"
                alt="Twitter"
                className="mr-2"
              />
            </Link>
            <Link href="/">
              <img
                src="/assets/images/socials/instagram.svg"
                alt="Instagram"
                className="mr-2"
              />
            </Link>

            <Link href="/">
              <img src="/assets/images/socials/facebook.svg" alt="Facebook" />
            </Link>
          </div>
        </Col>
        <Col
          xs={6}
          md={2}
          className="mb-3 mb-md-0  order-1 order-md-1 max-content-xs d-none d-md-block"
        >
          <h5>Products</h5>
          <ul className="list-unstyled">
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/tinted-glass/" ? "active" : ""
                }`}
                href="/tinted-glass"
              >
                <span className="about">Tinted Glass Services </span>
                {/* <img
                  src="/assets/images/common/PadiBlack.png"
                  alt="padiLogo"
                  height={15}
                /> */}
                {/* Padi{" "} */}
              </Link>{" "}
            </li>

            <li>
              <Link
                className={`footerLink ${
                  pathname === "/land-scraping/" ? "active" : ""
                }`}
                href="/land-scraping"
              >
                <span className="about">Landscaping Services </span>
                {/* <img
                  src="/assets/images/common/CertifiPadi.png"
                  alt="certifiLogo"
                  height={15}
                /> */}
                {/* Certifi{" "} */}
              </Link>{" "}
            </li>
          </ul>
        </Col>
        {/* <Col
          xs={12}
          md={2}
          className="mb-3 mb-md-0 order-3 order-md-2 d-none d-md-block"
        >
          <h5>Legal</h5>
          <ul className="list-unstyled">
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/terms/" ? "active" : ""
                }`}
                href="/terms"
              >
                Terms & Condition
              </Link>{" "}
            </li>

            <li>
              <Link
                className={`footerLink ${
                  pathname === "/policy/" ? "active" : ""
                }`}
                href="/policy"
              >
                Privacy Policy
              </Link>{" "}
            </li>
          </ul>
        </Col> */}
        <Col
          xs={6}
          md={2}
          className="order-2 order-md-3 max-content-xs d-none d-md-block"
        >
          <h5>Company</h5>
          <ul className="list-unstyled">
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/about/" ? "active" : ""
                }`}
                href="/about"
              >
                {" "}
                Our Stories{" "}
              </Link>{" "}
            </li>
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/contact/" ? "active" : ""
                }`}
                href="/contact"
              >
                {" "}
                Contact Us{" "}
              </Link>{" "}
            </li>
            {/* <li>
              <Link
                className={`footerLink ${pathname === "/faq/" ? "active" : ""}`}
                href="/faq"
              >
                {" "}
                FAQ{" "}
              </Link>{" "}
            </li> */}
            {/* <li>Career</li> */}
          </ul>
        </Col>

        <Col
          xs={6}
          className="mb-3 mb-md-0  order-1 max-content-xs d-block d-md-none"
        >
          <h5>Products</h5>
          <ul className="list-unstyled">
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/tinted-glass/" ? "active" : ""
                }`}
                href="/tinted-glass"
              >
                <span className="about">Tinted Glass Services </span>
                {/* <img
                  src="/assets/images/common/PadiBlack.png"
                  alt="padiLogo"
                  height={15}
                /> */}
              </Link>{" "}
            </li>

            <li>
              <Link
                className={`footerLink ${
                  pathname === "/land-scraping/" ? "active" : ""
                }`}
                href="/land-scraping"
              >
                <span className="about">Landscaping Services </span>
                {/* <img
                  src="/assets/images/common/CertifiPadi.png"
                  alt="certifiLogo"
                  height={15}
                /> */}
              </Link>{" "}
            </li>
          </ul>
        </Col>

        <Col xs={6} className="mb-3 mb-md-0 order-3 d-block d-md-none m-4rem">
          <h5>Company</h5>
          <ul className="list-unstyled">
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/about/" ? "active" : ""
                }`}
                href="/about"
              >
                {" "}
                Our Stories{" "}
              </Link>{" "}
            </li>
            <li>
              <Link
                className={`footerLink ${
                  pathname === "/contact/" ? "active" : ""
                }`}
                href="/contact"
              >
                {" "}
                Contact Us{" "}
              </Link>{" "}
            </li>
            <li>
              {/* <Link
                className={`footerLink ${pathname === "/faq/" ? "active" : ""}`}
                href="/faq"
              >
                {" "}
                FAQ{" "}
              </Link>{" "} */}
            </li>
            {/* <li>Career</li> */}
          </ul>
        </Col>
        {/* <Col xs={6} className="order-2 max-content-xs d-block d-md-none">
          <h5>Legal</h5>
          <ul className="list-unstyled">
            <li>Terms & Condition</li>
            <li>Privacy Policy</li>
          </ul>
        </Col> */}
      </Row>
      <Row className="justify-content-center copyright">
        <Col xs={12} className="text-center">
          <small>Copyright {new Date().getFullYear()} &copy; atLast</small>
        </Col>
      </Row>
    </Container>
  );
};
export default Footer;
