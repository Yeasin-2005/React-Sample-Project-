import React from 'react'
import mark from "../assets/mark.png"
import tik from "../assets/tik.svg"

const Man = () => {
  return (
    <div className='container man pt-[90px] pb-[45px] pl-[45px] rounded-2xl'>
      <div className='h-[492px] w-[447px] bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.25)] pt-[48px]'>
        <div className='w-[356px] mx-auto'>
           <img src={mark} alt="" />
          <p className='text-[25px] font-[600] leading-10 pt-5 pb-7.5'>This platform is one of the best companies I have dealt with in Indonesia.
             They’re always happy to help, and i wouldn’t hesitate to recommend them.</p>
             <h2 className='text-xl font-bold leading-7'>Daniel Anderson</h2>
         <ul className='flex gap-2'>
             <img src={tik} alt="" />
             <h5>Verified customer</h5>
        </ul>
        </div>
      </div>
      
    </div>
  )
}

export default Man
