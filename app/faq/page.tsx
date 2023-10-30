import React from 'react'
import FaqBlock from '../components/Faq/Faq'
import Subscription from '../components/Common/Subscribe/Subscription';

const Faq = () => {
  return (
    <main>
      <section>
        <FaqBlock showTabs={true} showHeader={true} showFooter={true} />
      </section>
      <div className="d-block d-md-none">
      <Subscription/>   
      </div>
    </main>
  )
}

export default Faq