import React from 'react'
import styles from './Footer.module.css'
import Image from 'next/image'
import profilePic from '../../../public/assets/logo/logo.svg'
import logo from '../../../public/assets/logo/logo.svg'

const Footer = () => {
  return (
   <footer className={styles.footer}>
      {/* <div>
         <Image src={logo} alt="Penaid logo"/>
            <p>Providing social and economic safety nets to pensioners, students and other underserved communities across Africa</p>
            
            <div className={styles.section}>
                <h4>Products</h4>
                <a href="#">Student Loan</a>
                <a href="#">Pensioner Loan</a>
            </div>
            
            <div className={styles.section}>
                <h4>Company</h4>
                <a href="#">Our Stories</a>
                <a href="#">Contact Us</a>
                <a href="#">FAQ</a>
                <a href="#">Career</a>
            </div>
            
            <div className={styles.section}>
                <h4>Legal</h4>
                <a href="#">Terms & Condition</a>
                <a href="#">Privacy Policy</a>
            </div>
    </div>
      <div className={styles.copyRight}>Copyright 2022 © PENAID</div> */}
    </footer>
  )
}

export default Footer

