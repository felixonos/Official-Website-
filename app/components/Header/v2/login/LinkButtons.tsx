/* eslint-disable @next/next/no-img-element */
import React from "react";
import parentStyles from "../styles.module.css";
import styles from "./styles.module.css";
import { CERTIFI_PORTAL_LOGIN, PADI_PORTAL_LOGIN } from "@/app/utils/constants";

const LinkButtons = () => {
  return (
    <div className={`${styles.linkButtons}`}>
      <LinkButton
        link={PADI_PORTAL_LOGIN}
        logoSrc="/assets/images/common/PadiBlack.png"
        title="PADI"
      />
      <LinkButton
        link={CERTIFI_PORTAL_LOGIN}
        logoSrc="/assets/images/common/CertifiPadi.png"
        title="CERTIFI"
      />
    </div>
  );
};

export default LinkButtons;

type LinkButtonProps = {
  link: string;
  logoSrc: string;
  title: string;
};
const LinkButton = ({ link, logoSrc, title }: LinkButtonProps) => {
  return (
    <a href={link} target="_blank">
      <button className={`${parentStyles.loginBtn} ${styles.mobileBtn}`}>
        <div>
          <span>Login to </span>
          <img src={logoSrc} alt={title} height={15} />
        </div>
        <img src="/assets/icons/arrow_login.svg" alt="" />
      </button>
    </a>
  );
};
