import React from 'react'

const FooterCol = ({p1,p2,p3,p4,p5,p6,IgSrc}) => {
  return (
    <div className='footercol'>
      <ul>
        <img src={IgSrc} alt="" />
        <h1 className='text-lg font-bold'>{p1}</h1>
        <li>{p2}</li>
        <li>{p3}</li>
        <li>{p4}</li>
        <li>{p5}</li>
        <li>{p6}</li>
      </ul>
    </div>
  )
}

export default FooterCol
