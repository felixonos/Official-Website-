/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import styles from "./styles.module.css";
import Link from "next/link";

const STEPS = {
  padi: {
    sideImg: "/assets/images/common/how_it_works.gif",
    apply: "",
    learnMore: "/pensioners",
    steps: [
      {
        icon: "/assets/images/students/studentStep1.svg",
        title: "Fill in your pension and loan details",
        text: "Tell us your monthly pension and choose the loan structure.",
      },
      {
        icon: "/assets/images/students/studentStep2.svg",
        title: "Fill in your details and documentation",
        text: "Fill out all your details and upload your documents.",
      },
      {
        icon: "/assets/images/students/studentStep3.svg",
        title: "Register modes of payment",
        text: " After your loan gets approved in principle, verify your mode of repayment.",
      },
      {
        icon: "/assets/images/students/studentStep4.svg",
        title: "Loan Approved & Disbursed",
        text: " Your loan gets approved and disbursed after verification of your repayment method.",
      },
    ],
  },
  certifi: {
    sideImg: "/assets/images/common/how_it_works.gif",
    apply: `${process.env.NEXT_PUBLIC_SLA_B2C_WEBSITE!}auth/login`,
    learnMore: "/students",
    steps: [
      {
        icon: "/assets/images/common/gradIcon.svg",
        title: "Browse Universities and Courses",
        text: "Select University Course & Configure Loan Amount",
      },
      {
        icon: "/assets/images/common/gradIcon2.svg",
        title: "Fill Student and Sponsor Details",
        text: "Fill out details for the sponsor as well as the student.",
      },
      {
        icon: "/assets/images/common/gradIcon3.svg",
        title: "Submit Documents",
        text: "Submit sponsor and student documents then await verification.",
      },
      {
        icon: "/assets/images/students/studentStep4.svg",
        title: "Loan Approved & Disbursed",
        text: "Verify your mode of repayments, upload proof of deposit, and the loan gets disbursed.",
      },
    ],
  },
};

const HowItWorks = () => {
  const [tab, setTab] = useState<"padi" | "certifi">("padi");

  const changeTab = (_tab: typeof tab) => () => {
    setTab(_tab);
  };

  return (
    <section className={`container2 ${styles.wrapper}`}>
      <div className={styles.header}>
        <div className={styles.headerContents}>
          <h2 className={styles.headerContentsTitle}>
            Simplified process, just for you.
          </h2>
        </div>
        <div className={styles.tabs}>
          <button
            data-active={tab === "padi"}
            onClick={changeTab("padi")}
            className={`${styles.tab} ${styles.padiTab}`}
          >
            PADI
          </button>
          <button
            data-active={tab === "certifi"}
            onClick={changeTab("certifi")}
            className={`${styles.tab} ${styles.certifiTab}`}
          >
            CERTIFI
          </button>
        </div>
      </div>
      <div className={styles.grids}>
        <div className={styles.gridLeft}>
          <div className={styles.gridLeftImageWrapper}>
            <div className={styles.gridLeftImageClip}>
              <img
                className={styles.gridLeftImage}
                src={STEPS[tab].sideImg}
                alt={tab}
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className={styles.gridRight}>
          <div className={styles.gridRightSteps}>
            {STEPS[tab]?.steps?.map((step, i) => (
              <div key={step.title} className={styles.gridRightStep}>
                <span className={styles.gridRightStepSubTitle}>
                  Step {i + 1}
                </span>
                <div className={styles.gridRightStepImgWrapper}>
                  <img
                    src={step.icon}
                    alt={step.title}
                    className={styles.gridRightStepImg}
                    loading="lazy"
                  />
                </div>
                <div className={styles.gridRightStepContents}>
                  <h4 className={styles.gridRightStepContentsTitle}>
                    {step.title}
                  </h4>
                  <p className={styles.gridRightStepContentsText}>
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.gridRightActions}>
            {STEPS[tab].apply && (
              <Link href={STEPS[tab].apply} className="penaid-gradient-2">
                Apply with ease{" "}
                <img
                  src="/assets/icons/arrow-right_white.png"
                  alt="Arrow Right Icon"
                  loading="lazy"
                />
              </Link>
            )}
            {STEPS[tab].learnMore && (
              <Link href={STEPS[tab].learnMore} className="box">
                <span className="learn-more">Learn More</span>{" "}
                <img
                  src="/assets/icons/ion_arrow-forward.png"
                  alt="Arrow Right Icon"
                  loading="lazy"
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
