import React from 'react'
import style from './StudentEligibilityNew.module.css'

const StudentEligibility = () => {
  return (
    <div className={style.pensionlayout}>
    <div className={style.pensioners}>
    <div className={style.pen_topdiv}>
      <div className={style.pensioners_text_container}>
        <p className={style.pensioners_text}>ELIGIBILITY</p>
      </div>
      <h1 className={style.pen_bigtext}>
        All you need to have to qualify for a loan. <br /> No
        <span className={style.hiddeStyle}>   {" "}  hidden</span> fees.
        <span className={style.pen_bigtext2}> <img src="/assets/images/common/colorSignature.svg" alt="" /></span>
      </h1>
      <div className={style.threeIcons}>
       <div><img src="/assets/images/common/A1.svg" alt="A1" /></div>
       <div> <img src="/assets/images/common/A2.svg" alt="A2" /></div>
      <div><img src="/assets/images/common/A3.svg" alt="A3" /></div>
      </div>
    </div>


    {/* container to text and image */}
    <div className={style.container}>
    <div className={style.pensionList}>

      <div className={style.pen_bottom_right}>
        <div className={style.pen_bottom_right_content}>
          <div className={style.pen_bottom_right_content_heading_container}>
            <div className={style.pen_bottom_right_content_heading}>
            You qualify for a loan if you can provide these;
            </div>
            <ul className={style.ul}>
              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>6 months bank statement of Sponsor</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>
                Proof of Admission for student
                </p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>Valid ID Card of Sponsor</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>School fees bill / Invoice in students name</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>Proof of Activated Remita by Sponsor</p>
              </li>
            </ul>

            <div className={style.pen_bottom_right_bottom_container}>
                <button>Get a Loan in less than 5 minutes</button>
                <a href="#"
                  >Learn More
                  <img src="./assets/images/ion_arrow-forward.svg" alt=""
                /></a>
              </div>
          </div>
        </div>
      </div>
    </div>

    <div className={style.pensionList2}>
      <img src="/assets/images/common/PensionEligibilityImage.svg" alt="PenImage" />
    </div>
    </div>

  </div>
  </div>
  )
}

export default StudentEligibility