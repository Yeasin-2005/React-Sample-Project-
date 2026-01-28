import React from 'react'

const Button = ({children}) => {
  return (
    <button  className='bg-primary py-[14px] px-7.5 text-white rounded-xl text-xl font-bold cursor-pointer'>
        {children}
    </button>
    
   
  )
}

export default Button

