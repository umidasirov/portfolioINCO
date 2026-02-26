import React, { useState } from 'react'
import './nav.scss'
import { Link } from 'react-router-dom';
import Logo from '../imgs/Group 1.png'

const Nav = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='nav'>
      <div className='logo_infinte'>
        <Link to='/'>
          <img style={{width:'80px'}} src={Logo} alt="" />
        </Link>
      </div>

      {/* Hamburger icon */}
      <div className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>
        <div className={menuOpen ? 'line line1 active' : 'line line1'}></div>
        <div className={menuOpen ? 'line line2 active' : 'line line2'}></div>
        <div className={menuOpen ? 'line line3 active' : 'line line3'}></div>
      </div>

      <div className={`nav_menu ${menuOpen ? 'open' : ''}`}>
        <Link onClick={() => setMenuOpen(false)} to=''>About us</Link>
        <Link onClick={() => setMenuOpen(false)} to='service'>Service</Link>
        <Link onClick={() => setMenuOpen(false)} to='portfolio'>Portfolio</Link>
        {/* <Link onClick={() => setMenuOpen(false)} to=''>Career</Link> */}
        {/* <Link onClick={() => setMenuOpen(false)} to='blog'>Blog</Link> */}
      </div>

      <div className='language'>
        <a href="tel:+998 99 904 55 76">
            <p style={{ color: 'white' }}><span>+998</span> ‎ 99 904 55 76</p>
          </a>
      </div>
    </div>
  )
}

export default Nav