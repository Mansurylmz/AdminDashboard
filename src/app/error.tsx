"use client"
import React from 'react'

interface Props {
  error:Error;
  reset:()=>void
}

const Error = ({error,reset}:Props) => {
  return (
    <div className='h-full grid place-items-center'>
      <div className='text-red-500 text-2xl font-bold text-center'>
        <h1>Bir hata oluştu</h1>
        <p>{error.message}</p>
      </div>
      <button onClick={reset}>Tekrar Dene</button>
    </div>
  )
}

export default Error