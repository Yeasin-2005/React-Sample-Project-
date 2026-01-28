import React from 'react'

const Card = ({ImgSrc,CardHead,CardPara,learnMore}) => {
  return (
    <div className='text-center mt-5 lg:mt-0 w-[370px] py-10 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.25)] rounded-2xl cursor-pointer transition-transform duration-400 ease-in-out hover:-translate-y-[50px]'>
      <img src={ImgSrc} alt="" className='mx-auto'/>
      <h2 className='font-bold leading-8 text-[25px] py-6'>{CardHead}</h2>
      <p className='w-70 mx-auto text-center pb-2'>{CardPara}</p>
      <button className='font-bold'>{learnMore}</button>
    </div>
  )
}

export default Card
