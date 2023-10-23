import React from 'react'
import FaqBlock from '../components/Faq/Faq'
import { Container, Row, Col, Button } from 'react-bootstrap';

const Faq = () => {
  return (
    <main>
      <section>
        <FaqBlock showTabs={true} showHeader={true} showFooter={true} />
      </section>
    </main>
  )
}

export default Faq