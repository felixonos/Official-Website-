/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useRef, useState } from "react";
import parentStyles from "../styles.module.css";
import styles from "./styles.module.css";
import { CERTIFI_PORTAL_LOGIN, PADI_PORTAL_LOGIN } from "@/app/utils/constants";

const DropdownButton = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      className={styles.dropdownBtnContainer}
      ref={dropdownRef}
      aria-expanded={open}
    >
      <button
        className={`${parentStyles.loginBtn} ${styles.dropDownToggleBtn}`}
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="login-dropdown-menu"
      >
        <span>Login</span>
        <img
          data-open={open}
          src="/assets/icons/arrow-login_desktop.svg"
          alt=""
        />
      </button>

      {open && <DropdownContainer closeOnClick={() => setOpen(false)} />}
    </div>
  );
};

export default DropdownButton;

const DropdownContainer = ({ closeOnClick }: { closeOnClick: () => void }) => {
  return (
    <div id="login-dropdown-menu" role="menu" className={styles.dropdownMenu}>
      <DropDownItem
        link={PADI_PORTAL_LOGIN}
        logoSrc="/assets/images/common/PadiBlack.png"
        title="PADI"
        closeOnClick={closeOnClick}
      />
      <DropDownItem
        link={CERTIFI_PORTAL_LOGIN}
        logoSrc="/assets/images/common/CertifiPadi.png"
        title="CERTIFI"
        closeOnClick={closeOnClick}
      />
    </div>
  );
};

type DropDownItemProps = {
  logoSrc: string;
  title: string;
  link: string;
  closeOnClick: () => void;
};
const DropDownItem = ({
  link,
  logoSrc,
  title,
  closeOnClick,
}: DropDownItemProps) => {
  return (
    <a
      href={link}
      target="_blank"
      role="menuitem"
      className={styles.dropdownItem}
      onClick={closeOnClick}
    >
      <img src={logoSrc} alt={title} />
      <img src="/assets/icons/arrow-login_desktop-up.svg" alt="" />
    </a>
  );
};
