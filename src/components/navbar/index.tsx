"use client"
import { sections } from '@/utils/constants'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'
import { RxHamburgerMenu } from 'react-icons/rx'
import Navlink from './navlink'

const Navbar = () => {
    
    
  return (
    <div className='min-h-screen min-w-[60px] bg-white'>
        <div className='navbar flex flex-col gap-5 fixed text-gray-500 h-screen z-50 border-zinc-300 bg-white'>
            <button className='grid place-items-center text-2xl pt-5'>
                <input type="checkbox" id='menu-toggle' />
                <label htmlFor="menu-toggle" className='menu-toggle'>
                    <RxHamburgerMenu />
                </label>
            </button>
            <div>
                {sections?.map((section,key)=>{
                    return (
                        <Navlink {...section} key={key}  />
                    )
                })}
            </div>
        </div>
    </div>
  )
}

export default Navbar