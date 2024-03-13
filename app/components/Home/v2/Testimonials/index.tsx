/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import styles from "./styles.module.css";

type Testimonial = {
  text: string;
  name: string;
  subText?: string;
};
const TESTIMONIALS: Testimonial[] = [
  {
    text: "Penaid was introduced to our Unilag sector by a vibrant and intelligent group. With Penaid's support, I established my fishpond business despite our low earnings as senior citizens. I highly recommend Penaid to the masses because it stands for the people. It's not for the oppressors; it's for the weak masses, the retired, not tired.",
    name: "Sanni Babatunde (aka Lobito),",
    subText: "University of Lagos Federal Pension Association",
  },
  {
    text: "I became acquainted with Penaid through a fellow pensioner who has benefited from their services. Operating a private school, I faced challenges obtaining loans from traditional banks due to high-interest rates and stringent conditions. Thanks to Penaid, I have taken loans multiple times to develop my school. Their minimal interest rates and lack of collateral requirements have benefited many pensioners like myself. I appreciate Penaid for their support and commitment to serving pensioners.",
    name: "Lawal Gbadero",
  },
  {
    text: "I operate renter services, and I recently took a loan from Penaid to purchase additional chairs for my business. This business has been instrumental in providing for my family's needs, and I have benefited from Penaid's support multiple times, with the business still flourishing. Penaid, you are our hope, and I trust in the work you are doing.",
    name: "Mr. Goodluck Olatunji",
  },
  {
    text: "It's been a blessing to discover Penaid, as it has resolved numerous challenges for retirees like myself. I've personally benefited from Penaid's support. The staff, mostly young and vibrant, have done an exceptional job in caring for the elderly. I commend them for their efforts and extend my gratitude.",
    name: "Comr. Oluremi Johnson",
  },
];

const Testimonials = () => {
  return (
    <section className={`container2 ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className={`chip ${styles.chip}`}>TESTIMONIALS</span>
        <h2 className={styles.title}>What our clIents are saying</h2>
      </div>
      <div className={styles.testimonials}>
        {TESTIMONIALS.map((testimonial) => (
          <div key={testimonial.text} className={styles.testimonial}>
            <div>
              <img
                src="/assets/images/common/testIcon.svg"
                alt="Quote Icon"
                loading="lazy"
              />
            </div>
            <p className={styles.testimonialText}>{testimonial.text}</p>
            <div className={styles.testimonialNameGroup}>
              <h5 className={styles.testimonialName}>{testimonial.name}</h5>
              {testimonial.subText && (
                <p className={styles.testimonialNameSubText}>
                  {testimonial.subText}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
