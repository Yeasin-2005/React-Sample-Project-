import React from 'react'
import tik from "../assets/tik.svg"
import star from "../assets/star.png"

const ReviewCard = ({para,ImgSrc,name}) => {
  return (
    <div className='w-[369px] shadow-[0_10px_25px_-10px_rgba(0,0,0,0.25)] rounded-2xl py-13 cursor-pointer transition-transform duration-400 ease-in-out hover:-translate-y-[50px]'>
      <div className='w-[258px] mx-auto '>
        <img src={star} alt="" />
        <p className='pt-5 pb-7.5'>{para}</p>
        <div className='flex gap-4 items-center'>
            <img src={ImgSrc} alt="" className='h-10 w-10 rounded-full bg-cover bg-center bg-no-repeat'/>
            <div>
                 <h2 className='font-[600] text-xl'>{name}</h2>
                <ul className='flex gap-1'>
                    <img src={tik} alt="" />
                    <p>Verified customer</p>
                </ul>
            </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewCard
