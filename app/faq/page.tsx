import React from 'react'
import FaqBlock from '../components/Faq/Faq'
import FaqHeading from '../components/Faq/FaqHeading'
import { Container, Row, Col, Button } from 'react-bootstrap';
import FaqHaveQuestion from '../components/Faq/FaqHaveQuestion'

const Faq = () => {
  return (
    <main>
      <section>
        <FaqHeading />
        <FaqBlock showTabs={true}/>
        <FaqHaveQuestion/>
      </section>
    </main>
  )
}

export default Faq