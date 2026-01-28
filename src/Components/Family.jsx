import React from 'react'
import family1 from "../assets/family1.png"
import family2 from "../assets/family2.png"
import family3 from "../assets/family3.png"

const Family = () => {
  return (
    <div className='container lg:flex justify-between items-center'>
        <img src={family1} alt="" />
        <ul className='text-center w-[370px]'>
            <img src={family2} alt="" />
            <h2 className='text-[25px] leading-10 font-[600] w-[326px] mx-auto tracking-[0.2] py-5 pb-2.5'>How to prevent and protect your family from Carbon monoxide</h2>
            <p className='w-[308px] mx-auto leading-[26px] font-[400]'>We share common trends, strategies ideas, opinion, short & log
stories from the team behind company.</p>
        </ul>
        <img src={family3} alt="" />
      
    </div>
  )
}

export default Family
