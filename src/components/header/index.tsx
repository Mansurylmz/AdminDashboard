import React from 'react'
import Input from './input'
import { BiSolidBellRing } from 'react-icons/bi'
import avatar from '@/assets/images/man.webp'
import Image from 'next/image'


const Header = () => {
  return (
          <header className='border-b border-zinc-300 bg-white flex justify-between p-5 md:px-8'>
              <Input />
              <div className='flex items-center gap-5'>
                <BiSolidBellRing className='text-xl cursor-pointer' />
                <div className='flex gap-3'>
                  <Image src={avatar} alt="avatar" width={50} height={50} className='rounded-full size-12' />
                  <div>
                    <p className='font-semibold'>Mansur Yılmaz</p>
                    <p className='text-sm text-zinc-500'>Admin</p>
                  </div>
                </div>
              </div>
          </header>
  )
}

export default Header