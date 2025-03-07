"use client";
/* eslint-disable @next/next/no-img-element */
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import styles from "./style.module.css";

const MessageDanfo = () => {
  const total = 5;
  return (
    <section className={styles.container}>
      <Swiper
        className={styles.swiper}
        modules={[Autoplay]}
        rewind={true}
        autoplay={{
          delay: 5000,
        }}
        loop={true}
      >
        {new Array(total).fill(0).map((_, index) => (
          <SwiperSlide key={index} className={styles.swiperSlide}>
            <img
              src={`/assets/images/iwd2025/danfo/${index + 1}.png`}
              alt="Inspirational Message"
              loading="lazy"
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default MessageDanfo;
