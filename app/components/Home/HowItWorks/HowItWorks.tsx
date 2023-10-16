'use client'
import React from 'react'
import style from './HowItWorksNew.module.css'
import Tabs from '@/node_modules/react-bootstrap/esm/Tabs'
import { Tab } from '@/node_modules/react-bootstrap/esm/index'
const HowItWorks = () => {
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
            {/* <div><img src="/assets/images/common/A1.svg" alt="A1" /></div>
       <div> <img src="/assets/images/common/A2.svg" alt="A2" /></div>
      <div><img src="/assets/images/common/A3.svg" alt="A3" /></div> */}

            <div className="mb-3" style={{ textAlign: "center" }}>
              <Tabs
                defaultActiveKey="profile"
                id="justify-tab-example"
                className="mb-3"
                justify
                justify-content='space between'
              >
                <Tab
                  eventKey="home"
                  title={
                    <span
                      style={{
                        color: "var(--penaid-grey-g-70, #B5B5B4)",
                        fontFamily: "Satoshi",
                        fontSize: "20px",
                        fontStyle: "normal",
                        fontWeight: "400",
                        lineHeight: "normal",
                      }}
                    >
                      Pensioners
                    </span>
                  }
                >
                  Tab content for Pensioners
                </Tab>
                <Tab
                  eventKey="profile"
                  title={
                    <span
                      style={{
                        color: "var(--penaid-green-g-300, #54C174)",
                        textAlign: "center",
                        fontFamily: "Satoshi",
                        fontSize: "20px",
                        fontStyle: "normal",
                        fontWeight: "700",
                        lineHeight: "normal",
                      }}
                    > Students</span>
                  }
                >
                  Tab content for Students
                </Tab>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowItWorks