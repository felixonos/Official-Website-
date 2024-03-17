/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import styles from "./styles.module.css";

import "swiper/css";
import "swiper/css/pagination";

import { Pagination, Autoplay } from "swiper/modules";

import "./styles.css";

type Testimonial = {
  text: string;
  name: string;
  subText?: string;
};

type SliderTestimonialsProps = {
  testimonials: Testimonial[];
};

const SliderTestimonials = ({ testimonials }: SliderTestimonialsProps) => {
  return (
    <section className={`container2 ${styles.wrapper}`}>
      <div className={styles.header}>
        <span className={`chip ${styles.chip}`}>TESTIMONIALS</span>
        <h2 className={styles.title}>What our clIents are saying</h2>
      </div>
      <div className={styles.swiperWrapper}>
        <Swiper
          className={styles.swiper}
          modules={[Pagination, Autoplay]}
          rewind={true}
          autoplay={{
            delay: 5000,
          }}
          pagination={{
            clickable: true,
            renderBullet: function (_, className) {
              return `<span class="${className}"></span>`;
            },
            el: ".penaid-testimonials-pagination-wrapper",
          }}
          breakpoints={{
            768: {
              slidesPerView: 2,
              slidesPerGroup: 2,
              spaceBetween: 16,
            },
          }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.text} className={styles.swiperSlide}>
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
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="penaid-testimonials-pagination-wrapper"></div>
      </div>
    </section>
  );
};

export default SliderTestimonials;
