import React from 'react'
import FaqBlock from '../components/Faq/Faq'
import FaqHeading from '../components/Faq/FaqHeading'
import { Container, Row, Col, Button } from 'react-bootstrap';


const Faq = () => {
  return (
    <main>
      <section>
        <FaqHeading />
        <FaqBlock/>
      </section>
    </main>
  )
}

export default Faq