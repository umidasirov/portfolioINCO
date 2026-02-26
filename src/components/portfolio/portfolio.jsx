import React from 'react'
import './portfolio.scss'
import { Link } from 'react-router-dom'
import bg_img from '../imgs/Section (2).png'
import edumark from '../imgs/edumark.jpg'
import myrobo from '../imgs/myrob.jpg'
import zamin from '../imgs/zamin.jpg'
import qizlar from '../imgs/qizlarRA.jpg'

const ArrowIcon = () => (
  <div className='arrow-icon'>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  </div>
)

const projects = [
  { img: zamin,   alt: 'Zamin',   href: 'https://zamin.adxamov.uz/',        name: 'Zamin',                 type: 'Web Platform', cardClass: 'card card-1' },
  { img: myrobo,  alt: 'Myrobo',  href: 'https://myrobo.uz/',               name: 'Myrobo',                type: 'Robotics',     cardClass: 'card card-2' },
  { img: edumark, alt: 'Edumark', href: 'https://edumark.uz/',              name: 'Edumark',               type: 'Education',    cardClass: 'card card-3' },
  { img: qizlar,  alt: 'Qizlar',  href: 'https://qizlar.raqamliavlod.uz/', name: 'Raqamli avlod qizlari', type: 'Platforma',    cardClass: 'card card-4' },
]

const Portfolio = () => {
  return (
    <div className='portfolio1'>
      <img id='bg_img' src={bg_img} alt="" />

      <div className='portfolio_menu'>
        <h1>Portfolio</h1>
        <p>Discover our diverse services tailored to help you succeed and provide great value.</p>
      </div>

      <div className='images'>
        {projects.map((project, index) => (
          <div className={project.cardClass} key={index}>
            <Link to={project.href} target='_blank'>
              <img src={project.img} alt={project.alt} />
              <div className='label'>
                <span>{project.name}</span>
                <small>{project.type}</small>
                <ArrowIcon />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Portfolio