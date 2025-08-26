import React, { FC } from 'react'
import { InfoCardItem } from '@/types'
import Image from 'next/image'

interface Props {
    item: InfoCardItem
}

const InfoCard:FC<Props> = ({item}) => {
    
  return (
    <div className='bg-white flex items-center justify-between rounded-lg p-3'>
        <div>
            <h4 className='text-gray-700 whitespace-nowrap text-base sm:text-sm'>{item.label}</h4>
            <p className='font-bold text-xl md:text-2xl'>{item.value}</p>
        </div>
        <Image src={item.icon} alt={item.label} width={56} height={56} />
    </div>
  )
}

export default InfoCard