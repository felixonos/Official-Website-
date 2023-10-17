import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import style from './PensionersNew.module.css'


const Pensioners = () => {
  return (

    <Container>
    {/* <div className={style.pensionlayout}> */}
    <Row className={style.pensioners}>
    <img src="/assets/images/common/SmallPensionStar.svg" alt="" className={style.d6} />
    <img src="/assets/images/common/pensionStar.svg" alt="" className={style.r3} />
    <Col xs={12} className={style.pen_topdiv}>
      <div className={style.pensioners_text_container}>
        <p className={style.pensioners_text}>PENSIONERS</p>
      </div>

      <div className={style.pen_bigtext}>
        Experience retirement on your terms. Get <span className={style.y}>pension</span> loans
        that empower you.
        <span className={style.pen_bigtext2}> <img src="/assets/images/common/signature.svg" alt="" /></span>
      </div>
    </Col>
    </Row>


    {/* container to text and image */}
    <Row className={style.container}>
    <Col xs={12} md={6} className={style.pensionList}>

      <div className={style.pen_bottom_right}>
        <div className={style.pen_bottom_right_content}>
          <div className={style.pen_bottom_right_content_heading_container}>
            <div className={style.pen_bottom_right_content_heading}>
              Access affordable pension loans with ease 👌🏽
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
    </Col>

    <Col xs={12} md={6} className={style.pensionList2}>
    {/* <div className={style.pensionBigImage}>
    <p>big image</p>
    <img src="/assets/images/common/pensionAward.svg" alt="pensionAward" className={style.pensionAward}/>
    </div>

    <div className={style.container}>
      <div className={style.img1}>
        <p> image 1</p>
        <img src="/assets/images/common/loanDisbursed.svg" alt="loan-disbursed" />
      </div>

      <div className={style.img2}>
        <p>image 2</p>
        <img src="/assets/images/common/HappyBeneficiary.svg" alt="beneficiary" />
      </div>
    </div> */}

    </Col>
    </Row>


  {/* </div> */}
    </Container>
  )
}

export default Pensioners