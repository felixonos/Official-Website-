import React from 'react'
import "./PensionVideo.module.css"
// import images from "../../../../public/assets/images/common/Frame.svg"
import style  from './PensionVideo.module.css';




const PensionVideo = () => {
  return (
    // <h1 className={style.set}>I love you</h1>
    <section>
      <div className={style.sectionVideo}>
        <div className={style.textSection}>
          <div className={style.afford}>
            <div className={style.affordText}>
              <p className={style.note}>
                <span className={style.new}>New!</span> Get affordable loans
                like never before! 🥳
              </p>
            </div>
            <div className={style.affordImage}>
              <img src="/assets/images/common/Frame.svg" alt="" />
            </div>
          </div>

          <div className={style.pensionText}>
            Turn your <span className={style.pensionStyle}>pension </span> into
            possibilities with customized loan solutions
          </div>

          <div className={style.exist}>
            ​We exist to help pensioners and students turn their retirement and
            educational dreams into reality.{" "}
            <span className={style.subexist}>It’s that easy!</span>
          </div>

          <div className={style.gapall}>
            <div className={style.loanbtn}>
              <div className={style.btnlayout}>
                <p className={style.loantxt}>
                  Get a Loan in less than 5 minutes
                </p>
              </div>

              <div className={style.playbtn}>
                <img src="/assets/images/common/Gridicons_play.svg" alt="" />
                <span className={style.playtext}>Play Testimonial Video</span>
              </div>
            </div>
          </div>
        </div>

        <div className={style.videoSec}>
          <div className={style.videoSec2}>
            <div className={style.videoSec3}>{/* image here */}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PensionVideo