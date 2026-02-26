import React from 'react'
import { Link } from 'react-router-dom'
import Service_divs from '../service-divs/service'
import bg_img from '../imgs/Section (1).png'
import './service.scss'

const Service = () => {
  return (
    <div className='service'>
      <img src={bg_img} alt="" />
      <Service_divs />
    </div>
  )
}

export default Service