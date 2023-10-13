import React from 'react'
import Image from 'next/image'
import logo from '../../../public/assets/logo/logo.svg'
import styles from './Header.module.css'
import Link from 'next/link'

const {navBlock, navLink, loginBtn, header, nav, link} = styles
const Header = () => {
  return (
    <header className={header}>
      <nav className={nav}>
         <div className={navBlock}>
          <Image src={logo} alt="Penaid logo"/>
          <ul className={navLink}>
              <li className={link}>
                <Link href="/">Students</Link>
              </li>
              <li className={link}>
               <Link href="/pensioners">Pensioners</Link>
              </li>
              <li className={link}>
                <Link href="/about">About Us</Link>
              </li>
              <li className={link}>
                <Link href="/faq">FAQ</Link>
              </li>
              <li className={link}>
                  <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <button className={loginBtn}>Login</button>
              </li>
            </ul>
          </div>
        </nav>
    </header>
  )
}

export default Header