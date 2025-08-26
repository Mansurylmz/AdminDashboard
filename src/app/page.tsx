import React from 'react'
import icon1 from '@/assets/images/icon-1.webp'
import icon2 from '@/assets/images/icon-2.webp'
import icon3 from '@/assets/images/icon-3.webp'
import icon4 from '@/assets/images/icon-4.png'
import InfoCard from '@/components/card/info-card'
import { InfoCardItem } from '@/types'
import SalesChart from '@/components/home/salesChart'
import CategoryChart from '@/components/home/categoryChart'
import { getValues } from '@/utils/service'

const Home =async () => {
  const values=await getValues()


  const cards:InfoCardItem[] = [
    {
      label: "Toplam Kullanıcı",
      value: values.total_users,
      icon: icon1
    },
    {
      label: "Toplam Sipariş",
      value: values.total_orders,
      icon: icon2
    },
    {
      label: "Toplam Satış",
      value: values.total_price + "$",
      icon: icon3
    },
    {
      label: "Toplam Ürün",
      value: values.total_products,
      icon: icon4
    }
  ]
  return (
    <div className='page'>
      <h1 className='title'>Admin Paneli</h1>
      <section className='grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-5'>
        {cards.map((i,key)=><InfoCard key={key} item={i}/>)}
      </section>
      <section className='grid lg:grid-cols-14 gap-5 my-10'>
        <div className='lg:col-span-9'>
          <SalesChart/>
        </div>
        <div className='lg:col-span-5'>
          <CategoryChart/>
        </div>
      </section>
    </div>
  )
}

export default Home