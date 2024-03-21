/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";

type Address = {
  city: string;
  location: string;
  main?: boolean;
};
const ADDRESS: Address[] = [
  {
    city: "Lagos (Headquarters)",
    location: "10, Bode Thomas Street, Surulere",
    main: true,
  },
  {
    city: "Ibadan",
    location: "3B, Aare Avenue, New Bodija, Ibadan, Oyo State",
  },
  {
    city: "Port Harcourt",
    location:
      "13, G.U. Ake Eliozu Road, beside Benita Oil & Gas Filling Station, Eliozu, PH.",
  },
  {
    city: "Abuja",
    location: "Z20 Asokoro Ultra Modern Market by Mammy Market Car Park",
  },
  {
    city: "Ogun",
    location: "56, Omida Shopping Mall, Ibara, Abeokuta, Ogun State",
  },
];

const Address = () => {
  return (
    <section className={styles.wrapper}>
      <div style={{ position: "relative" }} className="container2">
        <h2 className={styles.title}>We are really close to you</h2>
        <div className={styles.grid}>
          <div className={styles.address}>
            <h3 className={styles.addressTitle}>
              Discover our network of dedicated agents across Nigeria, ensuring
              personalized assistance at every step. Find below our physical
              offices in key regions.
            </h3>
            <div className={styles.boxGroup}>
              {ADDRESS.map((address) => (
                <div
                  key={address.city}
                  className={`${styles.addressBox} ${
                    address.main ? styles.addressBoxGradient : ""
                  }`}
                >
                  <p className={styles.addressBoxLeft}>{address.city}</p>
                  <p className={styles.addressBoxRight}>{address.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Address;
