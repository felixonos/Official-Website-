import React from 'react'
import FaqBlock from '../../Faq/Faq'
import { Container } from 'react-bootstrap'

const FAQ = () => {
  return (
    <Container>
      <FaqBlock showTabs={false} showHeader={false} showFooter={false } />
    </Container>
  )
}

export default FAQ