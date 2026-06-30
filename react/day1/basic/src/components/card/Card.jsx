import React from 'react'

const Card = (props) => {
  return (
    <>
    <div className='w-64 h-64 bg-amber-300 rounded-2xl shadow-lg flex flex-col justify-center items-center p-6 text-center p-4 m-3  '>
        <h2 className='text-2xl font-bold text-black-100'>{props.name}</h2>
        <p className='text-sm text-shadow-white font-medium mt-1'>{props.company}</p>
    </div>
    </>
    
  )
}

export default Card