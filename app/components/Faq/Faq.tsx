'use client'

import React, { useState } from 'react'
import { AiFillMinusCircle, AiFillPlusCircle } from 'react-icons/ai';
import { Accordion, Button, Card, Tab, Tabs } from 'react-bootstrap';
import './Faq.css'
import { studentFAQs } from './student';
import {pensionerFAQs} from './pensioners'

const  studentFaq = studentFAQs
const FaqBlock = () => {
  const [activeTab, setActiveTab] = useState<string>('pensioners');
  const [openItem, setOpenItem] = useState<string | null>(null);

  return (
    <div className="info-tabs-container">
        <Tabs 
            activeKey={activeTab} 
            onSelect={(k) => k ? setActiveTab(k) : void 0}
            className="tab-style"
          >
            <Tab eventKey="pensioners" title="Pensioners"></Tab>
            <Tab eventKey="students" title="Students"></Tab>
        </Tabs>

      <Accordion defaultActiveKey="0">
          {activeTab === 'pensioners' && pensionerFAQs.map((faq, index) => (
          <Accordion.Item key={index} eventKey={index.toString()} className="accordion-item-custom">
            <Accordion.Header onClick={() => setOpenItem(openItem === index.toString() ? null : index.toString())}>
              <div className='header-content'>
                {faq.question}
                {openItem === index.toString() ? <AiFillPlusCircle /> : <AiFillMinusCircle />}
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
                {openItem === index.toString() ? <AiFillPlusCircle /> : <AiFillMinusCircle />}
              </div>
            </Accordion.Header>
            <Accordion.Body>
              {faq.answer}
            </Accordion.Body>
          </Accordion.Item>
        ))}
       
      </Accordion>
    </div>
  );
}


export default FaqBlock