import React from 'react'
import Button from './Button'
import banner from "../assets/banner.png"

const Banner = () => {
  return (
    <div className=' mt-32.5 mb-[212px]'>
      <div className="container flex items-center">
        <ul>
          <h1 className='text-[70px] font-bold leading-[90px] w-[680px] tracking-[0.2]'>We Are Ready To Make Your New Life Happier.</h1>
        <p className='w-[627px] text-xl leading-9 font-[400] pt-7.5 pb-10'>We work with several leading insurance companies to secure insurance coverages tailored to meet your needs.</p>
        <Button>Get a consultation</Button>
        </ul>
        
          <img src={banner} alt="" className='absolute right-0 top-40' />
        
      </div>
    </div>
  )
}

export default Banner
