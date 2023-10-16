import React from 'react'
import style from './TestimonialsNew.module.css'

const Testimonials = () => {
  return (
    // <div>Testimonials</div>
    <div className={style.pensionlayout}>
      <div className={style.pensioners}>
        <div className={style.pen_topdiv}>
          <div className={style.pensioners_text_container}>
            <p className={style.pensioners_text}>TESTIMONIALS</p>
          </div>
          <h1 className={style.pen_bigtext}>What our customers are saying</h1>
          <div className={style.threeIcon1}>
            {/* first con */}
            <div className={style.testyImage}>
              {/* image upload */}
              <img src="/assets/images/common/testyImage1.svg" alt="" />
            </div>
            <div className={style.testyTest}>
              <div className="icon">
                <img src="/assets/images/common/testIcon.svg" alt="" />
              </div>
              <p className={style.iconTxt}>
                Worried you might not get the right loan for your dream school?
                Penaid is here for you. We aim to provide the. Worried you might
                not get the right loan for your dream school? Penaid is here for
                you. We aim to provide the{" "}
              </p>
              <div className={style.hi}>Stephen Benson </div>
            </div>
          </div>
          <div className={style.threeIcons}>
            {/* second con */}
            <div className={style.testyImage}>
              {/* image upload */}
              <img src="/assets/images/common/testyImage2.svg" alt="" />
            </div>
            <div className={style.testyTest}>
              <div className="icon">
                <img src="/assets/images/common/testIcon.svg" alt="" />
              </div>
              <p className={style.iconTxt}>
                Worried you might not get the right loan for your dream school?
                Penaid is here for you. We aim to provide the. Worried you might
                not get the right loan for your dream school? Penaid is here for
                you. We aim to provide the{" "}
              </p>
              <div className={style.hi}> Mustapha Ahmed</div>
            </div>
          </div>
          <div className={style.threeIcons}>
            {/* third con */}
            <div className={style.testyImage}>
              {/* image upload */}
              <img src="/assets/images/common/testyImage3.svg" alt="" />
            </div>
            <div className={style.testyTest}>
              <div className="icon">
                <img src="/assets/images/common/testIcon.svg" alt="" />
              </div>
              <p className={style.iconTxt}>
                Worried you might not get the right loan for your dream school?
                Penaid is here for you. We aim to provide the. Worried you might
                not get the right loan for your dream school? Penaid is here for
                you. We aim to provide the{" "}
              </p>
              <div className={style.hi}>Stephen Benson</div>
            </div>
          </div>
          <div className={style.readMore}>
            Read More
            <img src="/assets/images/common/iconArrow.svg" alt="" />
          </div>

          <div className={style.threeIcon3}>
            <div>
              <img src="/assets/images/common/A1.svg" alt="A1" />
            </div>
            <div>
              {" "}
              <img src="/assets/images/common/A2.svg" alt="A2" />
            </div>
            <div>
              <img src="/assets/images/common/A3.svg" alt="A3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials