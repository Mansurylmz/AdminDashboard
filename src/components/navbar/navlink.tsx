'use client'
import React, { FC } from 'react'
import { Option } from '@/types'
import Link from 'next/link'
import { usePathname } from 'next/navigation'




const Navlink = ({name,icon,url}:Option) => {
  const pathname = usePathname()
  
    
  return (
    <Link href={url || "/"}>
        <div className={`flex items-center gap-2 p-5 hover:bg-gray-100 transition border-l-2 border-transparent ${pathname===url ? "text-blue-500" : "border-blue-500"}`}>
            {icon}
            <span className='nav-text'>{name}</span>
        </div>
    </Link>
  )
}

export default Navlink