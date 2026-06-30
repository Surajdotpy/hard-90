import React, { useState } from 'react'

const Counter = () => {
   const [count, setCount] = useState(0)
  return (
    <div className='w-64 h-64 bg-blue-600  flex flex-col items-center justify-center font-bold text-shadow-indigo-50'>
        <h1>You have clicked {count} times</h1>
        <button className='bg-blue-300 rounded-xl text-sm p-3 m-3 cursor-pointer font-bold' onClick={() =>{
            setCount(count+1)
        }}>Click me</button>
    </div>
  )
}

export default Counter