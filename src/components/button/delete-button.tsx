"use client"
import { deleteProducts } from '@/utils/service'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

interface Props {
    id:string
}

const DeleteButton = ({id}:Props) => {
    const [isLoading,setIsLoading]=useState<boolean>(false)
   const router= useRouter()
    const handleDelete=async()=>{
        if(!confirm("Bu ürünü silmek istediğinizden emin misiniz?")) return ;
        try{
            setIsLoading(true)
            deleteProducts(id)
            router.refresh()

        }
        catch(error){}
        finally{
            setIsLoading(false)
        }
    }
  return (
    <button disabled={isLoading} onClick={handleDelete} className={`bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors cursor-pointer w-19 disabled:opacity-70 disabled:cursor-not-allowed`}>
        {isLoading ? "Siliniyor" : "Sil"}
    </button>
  )
}

export default DeleteButton