'use client'

import React, { useState } from 'react'
import styles from './Header.module.css'
import Image from 'next/image'
import logo from '/public/assets/images/logo.png'
import cancel from '../../../public/assets/images/common/cancel.svg'
import hamburger from '../../../public/assets/images/common/harmburger.svg'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import './Header.css'
import gbStyle from '../common.module.css'
import { Container } from 'react-bootstrap'
const {loginBtn,  active, icon, mobile, list, nav, link, navbar} = styles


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
    { path: '/students', label: 'Students' },
    { path: '/pensioners', label: 'Pensioners' },
    { path: '/about', label: 'About Us' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact' },
  ];

  return (

  <header>
    <Container>
      <nav className={nav}>
        <Link  href='/'>
          <Image className={gbStyle.pointer} src={logo} width={120} alt="Penaid logo" />
        </Link>
        <div>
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
            <li className={list}>
              <button className={loginBtn} onClick={redirect}>
                Login
              </button>
            </li>
          </ul>
        </div>
        <div className={mobile} onClick={toggleMenu}>
          {menuOpen ? (
            <Image className={icon} src={cancel} alt="Cancel" />
            ) : (
              <Image className={icon} src={hamburger} alt="Menu" />
              )}
        </div>
      </nav>
    </Container>
  </header>
  );
};


export default Header
