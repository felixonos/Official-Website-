'use client'
import React from 'react'
import style from './HowItWorksNew.module.css'
import Tabs from '@/node_modules/react-bootstrap/esm/Tabs'
import { Col, Container, Row, Tab } from '@/node_modules/react-bootstrap/esm/index'
import HowItWorkSection from '../../Student/HowItWorks/HowItWorkSection'
import StudentLadypix from "../../../../public/assets/images/students/StudentLadypix.svg";
import Step1Icon from "../../../../public/assets/images/students/studentStep1.svg";
import Step12con from "../../../../public/assets/images/students/studentStep2.svg";
import Step13con from "../../../../public/assets/images/students/studentStep3.svg";
import Step14con from "../../../../public/assets/images/students/studentStep4.svg";
import './HowItWorks.css'
import arrowIcon from "../../../../public/assets/images/students/studentArrow-forward.svg";
const HowItWorks = () => {



  const scrollToLoanCalculator = () => {
    const loanCalculatorElement = document.getElementById('LonCalculator');
    if (loanCalculatorElement) {
      loanCalculatorElement.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    // <div>HowItWorks</div>
    <div className={style.pensionlayout}>
      <div className={style.pensioners}>
        <div className={style.pen_topdiv}>
          <div className={style.pensioners_text_container}>
            <p className={style.pensioners_text}>HOW IT WORKS</p>
          </div>
          <h1 className={style.pen_bigtext}>I want to get a loan right away</h1>
          <div className={style.threeIcons}>
      
            <Container>
            <Tabs defaultActiveKey="pensioners" id="loan-tabs" className="infoTabContainer">
                  <Tab eventKey="pensioners" title="Pensioners " className="pensionerInfoTab">
                    <LoanContent />
                  </Tab>
                <Tab eventKey="students" title="Students" className={style.studentInfoTab}>
                  <LoanContent />
                </Tab>
            </Tabs>
    </Container>

            
          </div>
        </div>
      </div>
    </div>
  );
}

const LoanContent = () => {
 return (
    <h1>Hello  World</h1>
  );


}

export default HowItWorks