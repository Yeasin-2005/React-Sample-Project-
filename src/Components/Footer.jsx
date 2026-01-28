import React from 'react'
import logo from "../assets/logo.png"
import FooterCol from './FooterCol'

const Footer = () => {
  return (
    <div className='container flex justify-between'>
      <div className='w-[263px]'>
        <FooterCol
      IgSrc={logo}
      p2="Build a modern and creative website with crealand"
      />
      </div>
      <FooterCol
      p1="Product"
      p2="Landingpage"
      p3="Features"
      p4="Documentation"
      p5="Referral Program"
      p6="Pricing"
      />
      <FooterCol
      p1="Services"
      p2="Documentation"
      p3="Design"
      p4="Themes"
      p5="Themes"
      p6="UI Kit"
      />
      <FooterCol
      p1="Company"
      p2="About"
      p3="Terms"
      p4="Privacy Policy"
      p5="Careers"
      />
      <FooterCol
      p1="More"
      p2="Documentation"
      p3="License"
      p4="Changelog"
      />
    </div>
  )
}

export default Footer
