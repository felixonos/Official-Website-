'use client'

import React, { useState } from 'react'
import { AiFillMinusCircle, AiFillPlusCircle } from 'react-icons/ai';
import {Container, Row, Col, Accordion, Button, Card, Tab, Tabs } from 'react-bootstrap';
import './Faq.css'
// import img from 'next/image'
import { studentFAQs } from './student';
import {pensionerFAQs} from './pensioners'
import activeuser from '../../../public/assets/images/faq/user-active.svg'
import activeMobileUser from '../../../public/assets/images/faq/mobileuser-active.svg'
import nonactiveuser from '../../../public/assets/images/faq/user-not-active.svg'
import nonactivecap from '../../../public/assets/images/faq/graduation-cap-not-active.svg'
import activecap from '../../../public/assets/images/faq/graduation-cap-active.svg'
import wave from '../../../public/assets/images/faq/faq-wavy.svg'
import gbStyle  from '../common.module.css';
import styles from './Faq.module.css'
const { faqSubHeading, width, customRight, faqFooterMargin, haveAQuestion, reachOutText } = styles

const FaqBlock = ({showTabs = true, showHeader = true, showFooter = true}) => {
  const [activeTab, setActiveTab] = useState<string>('pensioners');
  const [openItem, setOpenItem] = useState<string | null>(null);
console.log(activeTab, 'activeTab')
  return (
    <Container>
       {
        showHeader && (
           <div className={faqSubHeading}>
            <Row className="justify-content-center mt-5">
                <Col xs={12} md={8} className="d-flex  flex-column justify-content-center align-items-center">
                    <h1 className='faq'>FAQs</h1>
                    <h4 className={`${width} faqSubTitle`}>We have answered any questions that you may have. If there are more, Please reach out to us.</h4>
                </Col>
          </Row>
          <img src={wave} className={`${customRight} position-absolute d-none d-md-block`} alt="wave icon"/> 
        </div>
        )
       }
      <Row>
        { showTabs && (
          <Col md={3}>
            <div className="tabs-container">
                <Tabs 
                    activeKey={activeTab} 
                    onSelect={(k) => k ? setActiveTab(k) : void 0}
                    className=""
                  >
                    <Tab eventKey="pensioners" title={
                    <>
                      <img  className="d-block d-md-none" src={activeTab === 'pensioners'? activeMobileUser : nonactiveuser } alt="pensioners"/> 
                      <img className="d-none d-md-block" src={activeTab === 'pensioners'? activeuser: nonactiveuser } alt="pensioners"/> Pensioner
                    </>
                  }></Tab>
                <Tab eventKey="students" title={<>
                  <img className="d-block d-md-none" src={activeTab === 'students' ? activeMobileUser : nonactivecap} alt="students" />
                  
                  <img  className="d-none d-md-block" src={activeTab === 'students' ? activecap : nonactivecap} alt="students" />
                  Students</>}></Tab>
                </Tabs>
            </div>
        </Col>
        )}
        <Col md={9} className={showTabs ? "" : "mx-auto"}>
              <div className="accordion-container">
                <Accordion defaultActiveKey="0">
                    {activeTab === 'pensioners' && pensionerFAQs.map((faq, index) => (
                    <Accordion.Item key={index} eventKey={index.toString()} className="accordion-item-custom">
                      <Accordion.Header onClick={() => setOpenItem(openItem === index.toString() ? null : index.toString())}>
                        <div className='d-flex justify-content-between align-items-center w-100 header-content'>
                          {faq.question}
                          {openItem === index.toString() ? <AiFillMinusCircle className='icon-style' />: <AiFillPlusCircle className='icon-style'/> }
                        </div>
                      </Accordion.Header>
                        <Accordion.Body className="pt-0">
                          
                            {faq.answer}
                          
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}
                  {activeTab === 'students' && studentFAQs.map((faq, index) => (
                    <Accordion.Item key={index} eventKey={index.toString()} className="accordion-item-custom">
                      <Accordion.Header onClick={() => setOpenItem(openItem === index.toString() ? null : index.toString())}>
                        <div className='d-flex justify-content-between align-items-center w-100 header-content'>
                          {faq.question}
                          {openItem === index.toString() ? <AiFillMinusCircle  className='icon-style'/> : <AiFillPlusCircle className='icon-style'/> }
                        </div>
                      </Accordion.Header>
                      <Accordion.Body className="pt-0">
                        {faq.answer}
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}
                
                </Accordion>
              </div>
        </Col>
        </Row>

      {
        showFooter && (
            <div className={`${faqFooterMargin} d-flex justify-content-center align-items-center`}>
              <Row className="w-100 justify-content-center align-items-center">
                <Col xs={12} md={8} lg={6} className="text-center">
                  <h2 className="headerTitle">Still have questions?</h2>
                  <p className={`${reachOutText} mx-auto`}>Reach out to us by clicking the button below.</p>
                  <Button className={`${gbStyle.primaryButtonGradient} penButton mx-auto mt-4 fw-bold`}>Contact Us</Button>
                </Col>
              </Row>
            </div>
        )
       }
    </Container>
  );
}



export default FaqBlock