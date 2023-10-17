'use client'

import React, { useState } from 'react'
import { AiFillMinusCircle, AiFillPlusCircle } from 'react-icons/ai';
import { Accordion, Button, Card, Tab, Tabs } from 'react-bootstrap';
import './Faq.css'
import Image from 'next/image'
import { studentFAQs } from './student';
import {pensionerFAQs} from './pensioners'
import activeuser from '../../../public/assets/images/faq/user-active.svg'
import nonactiveuser from '../../../public/assets/images/faq/user-not-active.svg'
import nonactivecap from '../../../public/assets/images/faq/graduation-cap-not-active.svg'
import activecap from '../../../public/assets/images/faq/graduation-cap-active.svg'

const  studentFaq = studentFAQs
const FaqBlock = () => {
  const [activeTab, setActiveTab] = useState<string>('pensioners');
  const [openItem, setOpenItem] = useState<string | null>(null);
console.log(activeTab, 'activeTab')
  return (
    <div className="info-tabs-container">
       <div className="tabs-container">
         <Tabs 
            activeKey={activeTab} 
            onSelect={(k) => k ? setActiveTab(k) : void 0}
            className="tab-style"
          >
            <Tab eventKey="pensioners" title={<><Image src={activeTab === 'pensioners'?activeuser: nonactiveuser } alt="pensioners"/> Pensioner</>}></Tab>
            <Tab eventKey="students" title={<><Image src={activeTab === 'students'? activecap: nonactivecap } alt="students"/> Students</>}></Tab>
        </Tabs>
    </div>

      <div  className="accordion-container">
          <Accordion defaultActiveKey="0">
              {activeTab === 'pensioners' && pensionerFAQs.map((faq, index) => (
              <Accordion.Item key={index} eventKey={index.toString()} className="accordion-item-custom">
                <Accordion.Header onClick={() => setOpenItem(openItem === index.toString() ? null : index.toString())}>
                  <div className='header-content'>
                    {faq.question}
                    {openItem === index.toString() ? <AiFillMinusCircle className='icon-style' />: <AiFillPlusCircle className='icon-style'/> }
                  </div>
                </Accordion.Header>
                  <Accordion.Body>
                    
                      {faq.answer}
                    
                </Accordion.Body>
              </Accordion.Item>
            ))}
            {activeTab === 'students' && studentFAQs.map((faq, index) => (
              <Accordion.Item key={index} eventKey={index.toString()} className="accordion-item-custom">
                <Accordion.Header onClick={() => setOpenItem(openItem === index.toString() ? null : index.toString())}>
                  <div className='header-content'>
                    {faq.question}
                    {openItem === index.toString() ? <AiFillMinusCircle  className='icon-style'/> : <AiFillPlusCircle className='icon-style'/> }
                  </div>
                </Accordion.Header>
                <Accordion.Body>
                  {faq.answer}
                </Accordion.Body>
              </Accordion.Item>
            ))}
          
          </Accordion>
      </div>
    </div>
  );
}


export default FaqBlock