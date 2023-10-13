import React from 'react'
import "./PensionVideo.Module.css"
// import images from "../../../../public/assets/images/common/Frame.svg"
// import style  from './PensionVideo.Module.css';

const PensionVideo = () => {
  return (
    // <h1 className={style.set}>I love you</h1>
    <section>
      <div className="sectionVideo">
        <div className="textSection">
          <div className="afford">
          <div className="affordText">
            <p className='note'><span className='new'>New!</span> Get affordable loans like never before! 🥳</p>
          </div>
          <div className='affordImage'>
          <img src="/assets/images/common/Frame.svg" alt="" />
          </div>
        </div>

        <div className="pensionText">
          Turn your <span className='pensionStyle'>pension </span> into possibilities with customized loan solutions
        </div>

        <div className="exist">
        ​We exist to help pensioners and students turn their retirement and educational dreams into reality. <span className='subexist'>It’s that easy!</span>
        </div>

        <div className="gapall">
        <div className="loanbtn">
          <div className="btnlayout">
            <p className='loantxt'>Get a Loan in less than 5 minutes</p>
          </div>

          <div className="playbtn">
            <img src="/assets/images/common/Gridicons_play.svg" alt="" /><span className='playtext'>Play Testimonial Video</span>
          </div>

        </div>
        </div>

        </div>

        <div className="videoSec">
          <div className="videoSec2">
            <div className="videoSec3">{/* image here */}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PensionVideo