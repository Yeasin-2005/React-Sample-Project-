import React from 'react'

const Heading = ({heder,heading,para}) => {
  return (
    <div className='mb-12 mt-32.5'>
      <h3 className='mx-auto font-bold tracking-[2px] border-b-[#313131] border-dashed border-b-2 w-[262px] text-center pb-5 text-primary'>{heder} </h3>
      <h2 className='pb-5 pt-7.5 text-[40px] font-bold leading-12 tracking-[0.2] text-center'>{heading}</h2>
      <p className='leading-[26px] font-[400] w-[602px] mx-auto text-center'>{para}</p>
    </div>
  )
}

export default Heading
