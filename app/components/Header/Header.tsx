"use client";

import React, { useState } from "react";
import styles from "./Header.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Header.css";
import gbStyle from "../common.module.css";
import { Container } from "react-bootstrap";
const {
  loginBtn,
  signUpBtn,
  active,
  icon,
  mobile,
  list,
  lists,
  nav,
  link,
  navbar,
} = styles;

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const redirect = () => {
    window.open(`${process.env.NEXT_PUBLIC_SLA_B2C_WEBSITE}auth/login`);
    // console.log("hello");
  };

  const navbarClass = menuOpen ? `${navbar} ${active}` : navbar;
  // console.log(navbarClass, "navbarClass");

  // const links = [
  //   { path: "/pensioners", label: "Padi" },
  //   { path: "/students", label: "Certifi" },
  //   { path: "/about", label: "About Us" },
  //   { path: "/faq", label: "FAQ" },
  //   { path: "#", label: "Blog" },
  // ];

  return (
    <header>
      <Container>
        <nav className={nav}>
          <div className="d-flex">
            <Link
              href="/"
              className="d-flex justify-content-center align-items-center"
            >
              <img
                className={gbStyle.pointer}
                src="/assets/images/logo.png"
                width={120}
                alt="Penaid logo"
              />
            </Link>
          </div>
          {/* <div className="d-flex justify-content-between w-100">
              <ul className={navbarClass}>
                {links.map(({ path, label }) => (
                  <li className={list} key={path}>
                    <Link
                      className={`headerNavLink ${
                        pathname === `${path}/` ? "active" : ""
                      }`}
                      href={path}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                <div className={`${styles.homeButtonMobile}`}>
                  <span className={`${styles.homeButton}`}>
                    <button className={loginBtn} onClick={redirect}>
                      Login
                    </button>
                  </span>
                </div>
              </ul>
              <div className={`${styles.homeButtonDesktop}`}>
                <span className={`${styles.homeButton}`}>
                  <button className={loginBtn} onClick={redirect}>
                    Login
                  </button>
                </span>
              </div>
            </div> */}

          <ul className={navbarClass}>
            <li className={lists}>
              <Link
                className={`headerNavLink ${
                  pathname === "/pensioners/" ? "active" : ""
                }`}
                href="/pensioners"
              >
                <img src="/assets/images/common/PadiBlack.png" alt="padiLogo" height={15}/>
              </Link>
            </li>
            <li className={list}>
              <Link
                className={`headerNavLink ${
                  pathname === "/students/" ? "active" : ""
                }`}
                href="/students"
              >
                <img
                  src="/assets/images/common/CertifiPadi.png"
                  alt="certifiLogo"
                  height={15}
                />
              </Link>
            </li>
            <li className={list}>
              <Link
                className={`headerNavLink ${
                  pathname === "/about/" ? "active" : ""
                }`}
                href="/about"
              >
                <span className="about">About Us </span>
              </Link>
            </li>
            <li className={list}>
              <Link
                className={`headerNavLink ${
                  pathname === "/faq/" ? "active" : ""
                }`}
                href="/faq"
              >
                <span className="about">FAQ</span>
              </Link>
            </li>
            <li className={list}>
              <Link
                className={`headerNavLink ${
                  pathname === "/contact/" ? "active" : ""
                }`}
                href="/contact"
              >
                <span className="about">Contact Us</span>
              </Link>
            </li>
            <li className={list}>
              <Link
                className={`headerNavLink ${
                  pathname === "/#/" ? "active" : ""
                }`}
                href="/#"
              >
                <span className="about">Blog</span>
              </Link>
            </li>
            <div className={`${styles.homeButtonMobile}`}>
              <span className={`${styles.homeButton}`}>
                <button className={loginBtn} onClick={redirect}>
                  Login
                </button>
              </span>
            </div>
          </ul>

          <div className={`${styles.homeButtonDesktop}`}>
            <span className={`${styles.homeButton}`}>
              <button className={loginBtn} onClick={redirect}>
                Login
              </button>
            </span>
          </div>

          <div className={mobile} onClick={toggleMenu}>
            {menuOpen ? (
              <img
                className={icon}
                src="/assets/images/common/cancel.svg"
                alt="Cancel"
              />
            ) : (
              <img
                className={icon}
                src="/assets/images/common/harmburger.svg"
                alt="Menu"
              />
            )}
          </div>
        </nav>
      </Container>
    </header>
  );
};

export default Header;
