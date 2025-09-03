/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./_styles.css";
import LinkButtons from "./login/LinkButtons";
import DropdownButton from "./login/DropdownButton";

const Header2 = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = !menuOpen ? "auto" : "hidden";
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link
          onClick={closeMenu}
          href="/"
          className="d-flex justify-content-center align-items-center"
        >
          {/* <img src="/assets/images/logo.png" width={120} alt="Penaid logo" /> */}
          <h2>Atlast</h2>
        </Link>

        <ul
          className={`${styles.navList} ${menuOpen ? styles.navListOpen : ""}`}
        >
          <li onClick={closeMenu} className={styles.navItem}>
            <Link
              className={`${styles.navListLink} ${
                pathname === "/tinted-glass/" ? styles.navListLinkActive : ""
              }`}
              href="/tinted-glass"
            >
              <span className="about">Tinted Glass Services </span>
              {/* <img
                src="/assets/images/common/PadiBlack.png"
                alt="padiLogo"
                height={15}
              /> */}
              <img
                className={styles.mobileOnly}
                src="/assets/icons/arrow-right.png"
                alt="arrow right"
              />
            </Link>
          </li>

          <li onClick={closeMenu} className={styles.navItem}>
            <Link
              className={`${styles.navListLink} ${
                pathname === "/land-scraping/" ? styles.navListLinkActive : ""
              }`}
              href="/land-scraping"
            >
              {/* <img
                src="/assets/images/common/CertifiPadi.png"
                alt="certifiLogo"
                height={15}
              /> */}
              <span className="about">Landscaping Services </span>
              <img
                className={styles.mobileOnly}
                src="/assets/icons/arrow-right.png"
                alt="arrow right"
              />
            </Link>
          </li>

          <li onClick={closeMenu} className={styles.navItem}>
            <Link
              className={`${styles.navListLink} ${
                pathname === "/about/" ? styles.navListLinkActive : ""
              }`}
              href="/about"
            >
              <span className="about">About Us </span>
              <img
                className={styles.mobileOnly}
                src="/assets/icons/arrow-right.png"
                alt="arrow right"
              />
            </Link>
          </li>
          {/*
          <li onClick={closeMenu} className={styles.navItem}>
            <Link
              className={`${styles.navListLink} ${
                pathname === "/blogs/" ? styles.navListLinkActive : ""
              }`}
              href="/blogs"
            >
              <span className="about">Blogs</span>
              <img
                className={styles.mobileOnly}
                src="/assets/icons/arrow-right.png"
                alt="arrow right"
              />
            </Link>
          </li> */}

          <li onClick={closeMenu} className={styles.navItem}>
            <Link
              className={`${styles.navListLink} ${
                pathname === "/contact/" ? styles.navListLinkActive : ""
              }`}
              href="/contact"
            >
              <span className="about">Contact Us </span>
              <img
                className={styles.mobileOnly}
                src="/assets/icons/arrow-right.png"
                alt="arrow right"
              />
            </Link>
          </li>

          <li
            onClick={closeMenu}
            className={`${styles.navItem} ${styles.mobileOnly}`}
          >
            {/* <LinkButtons /> */}
          </li>
        </ul>
        <div className={styles.desktopOnly}>{/* <DropdownButton /> */}</div>
        <button
          className={`${styles.mobileToggle} ${styles.mobileOnly}`}
          onClick={toggleMenu}
        >
          {menuOpen ? (
            <img
              className={styles.icon}
              src="/assets/icons/close-circle.png"
              alt="Close Menu"
            />
          ) : (
            <img
              className={styles.icon}
              src="/assets/images/common/harmburger.svg"
              alt="Open Menu"
            />
          )}
        </button>
      </nav>
    </header>
  );
};

export default Header2;
