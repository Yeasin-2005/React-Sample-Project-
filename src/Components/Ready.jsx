import React from 'react'
import Button from './Button'

const Ready = () => {
  return (
    <div className='py-32.5 my-32.5 bg-[#313131]'>
        <div className="container text-center">
            <h3 className='text-white leading-15 text-[40px] font-bold tracking-[0.2px] w-[893px] mx-auto'>Ready To Get Insured? Submit Your Request 
And Hear Back As Soon As Tomorroe.</h3>
            <ul className='flex gap-2 mx-auto w-[495px] pt-5 pb-7.5' >
                <input type="email" placeholder='Your Email' className='py-[17px] pl-4 w-[303px] rounded-2xl bg-white'/>
                <Button>Get started</Button>
            </ul>
            <h3 className='text-white w-[555px] mx-auto leading-7 font-[400]'>Get a response tomorrow if you submit by 9pm today. If we received after 9pm will get a reponse the following day.</h3>
        </div>
      
    </div>
  )
}

export default Ready
