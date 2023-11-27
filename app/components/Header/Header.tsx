'use client'

import React, { useState } from 'react'
import styles from './Header.module.css'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import './Header.css'
import gbStyle from '../common.module.css'
import { Container } from 'react-bootstrap'
const {loginBtn, signUpBtn, active, icon, mobile, list, nav, link, navbar} = styles


const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const redirect = () => {
    console.log('hello');
  };

  const navbarClass = menuOpen ? `${navbar} ${active}` : navbar;
  console.log(navbarClass, 'navbarClass');

  const links = [
    { path: '/pensioners', label: 'Padi' },
    { path: '/students', label: 'Penpay' },
    { path: '/about', label: 'About Us' },
    { path: '/faq', label: 'FAQ' },
    { path: '#', label: 'Blog' },
  ];

  return (

  <header>
    <Container>
      <nav className={nav}>
        <div className='d-flex justify-content-equally'>
          <Link  href='/'>
            <img className={gbStyle.pointer} src="/assets/images/logo.png" width={120} alt="Penaid logo" />
          </Link>
          <ul className={navbarClass}>
            {links.map(({ path, label }) => (
              <li className={list} key={path}>
                <Link
                  className={`headerNavLink ${pathname === `${path}/` ? 'active' : ''}`}
                  href={path}
                  >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {/* <div className='d-flex gap-4'>
               <button className={loginBtn} onClick={redirect}>
                Login
              </button>
               <button className={signUpBtn} onClick={redirect}>
                Sign Up
              </button>
        </div> */}
     
        <div className={mobile} onClick={toggleMenu}>
          {menuOpen ? (
            <img className={icon} src="/assets/images/common/cancel.svg" alt="Cancel" />
            ) : (
              <img className={icon} src="/assets/images/common/harmburger.svg" alt="Menu" />
              )}
        </div>
      </nav>
    </Container>
  </header>
  );
};


export default Header
