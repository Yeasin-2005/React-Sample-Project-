import React from 'react'
import logo from "../assets/logo.png"

import Button from './Button'

const Navbar = () => {
  return (
 <div className="container">
     <nav className=' flex justify-between mt-10 items-center'>
          <div><img src={logo} alt="" /></div>
      
       <ul className='hidden lg:flex gap-10 text-text md-hidden'>
        <li>Home</li>
        <li>Pages</li>
        <li>Services</li>
        <li>Portfolio</li>
        <li>Blog</li>
        <li>Contact Us</li>
      </ul>
         <Button>Call Now</Button>
    </nav>
 </div>
  )
}

export default Navbar
