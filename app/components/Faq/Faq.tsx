'use client'

import React, { useState } from 'react'
import { AiFillMinusCircle, AiFillPlusCircle } from 'react-icons/ai';
import {Container, Row, Col, Accordion, Button, Card, Tab, Tabs } from 'react-bootstrap';
import './Faq.css'
import Image from 'next/image'
import { studentFAQs } from './student';
import {pensionerFAQs} from './pensioners'
import activeuser from '../../../public/assets/images/faq/user-active.svg'
import activeMobileUser from '../../../public/assets/images/faq/mobileuser-active.svg'
import nonactiveuser from '../../../public/assets/images/faq/user-not-active.svg'
import nonactivecap from '../../../public/assets/images/faq/graduation-cap-not-active.svg'
import activecap from '../../../public/assets/images/faq/graduation-cap-active.svg'

const studentFaq = studentFAQs

const FaqBlock = ({showTabs = true}) => {
  const [activeTab, setActiveTab] = useState<string>('pensioners');
  const [openItem, setOpenItem] = useState<string | null>(null);
console.log(activeTab, 'activeTab')
  return (
    <Container>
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
                      <Image  className="d-block d-md-none" src={activeTab === 'pensioners'? activeMobileUser : nonactiveuser } alt="pensioners"/> 
                      <Image className="d-none d-md-block" src={activeTab === 'pensioners'? activeuser: nonactiveuser } alt="pensioners"/> Pensioner
                    </>
                  }></Tab>
                <Tab eventKey="students" title={<>
                  <Image className="d-block d-md-none" src={activeTab === 'students' ? activeMobileUser : nonactivecap} alt="students" />
                  <Image  className="d-none d-md-block" src={activeTab === 'students' ? activecap : nonactivecap} alt="students" />
                  Students</>}></Tab>
                </Tabs>
            </div>
        </Col>
        )}
        <Col md={9}>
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
    </Container>
  );
}



export default FaqBlock