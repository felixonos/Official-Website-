import React from 'react'
import style from './StudentsNew.module.css'

const Students = () => {
  return (
    // <div>Students</div>
    <div className={style.pensionlayout}>
    <div className={style.pensioners}>
    <img src="/assets/images/common/studentStar1.svg" alt="" className={style.d6} />

    <img src="/assets/images/common/studentStar.svg" alt="" className={style.r3} />

    <div className={style.pen_topdiv}>
      <div className={style.pensioners_text_container}>
        <p className={style.pensioners_text}>STUDENTS</p>
      </div>
      <h1 className={style.pen_bigtext}>
        {/* Experience retirement on your terms. Get <span className={style.pen_bigtext2}>pension</span> loans
        that empower you. */}
        Unlock the value of your <span className={style.pen_bigtext2}>education.</span> Get affordable loans to accelerate your dreams.
        <span className={style.pen_bigtext2}> <img src="/assets/images/common/signature.svg" alt="" /></span>
      </h1>
    </div>


    {/* container to text and image */}
    <div className={style.container}>
    <div className={style.pensionList}>

      <div className={style.pen_bottom_right}>
        <div className={style.pen_bottom_right_content}>
          <div className={style.pen_bottom_right_content_heading_container}>
            <div className={style.pen_bottom_right_content_heading}>
            Your dreams are valid. Let’s make them come true! 👨🏽‍🎓
            </div>
            <ul className={style.ul}>
              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>No collateral required whatsoever</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>
                  Amazing support staff ready to answer all of your questions
                </p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>Smooth and without unnecessary stress</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>Sign-up to credit alert takes only 7 working days</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>Check your repayment balance with USSD</p>
              </li>

              <li className={style.li}>
                <img className={style.img}
                  src="/assets/images/common/tick-circle-solid.svg"
                  alt="" />
                <p className={style.p}>Build up your credit-worthiness.</p>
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
    <div className={style.pensionBigImage}>


      <div

      style={{
        position: 'relative',
        width: '100%',
        height: '634px', // Set the height as needed
        backgroundImage: 'url("/assets/images/common/studentMan.svg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius:'15px',
      }}
    >
      {/* Centered Image */}
      <img
        src="/assets/images/common/studentCollected.svg"
        alt=""
        style={{
          position: 'absolute',
          top: '82%',
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>

    </div>

    </div>
    </div>

  </div>
  </div>
  )
}

export default Students