"use client"
import { deleteUser } from '@/utils/service';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import { FaSpinner, FaTrash } from 'react-icons/fa';

const BanButton = ({ id }: { id: string }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const router = useRouter();
  
    // sil butonuna tıklanınca
    const handleDelete = async () => {
      if (!confirm("Bu kullanıcıyı silmek istediğinize emin misiniz?")) return;
  
      setIsLoading(true);
      deleteUser(id)
        .then(() => {
          
          router.refresh();
        })
        .catch(() => {
          
        })
        .finally(() => {
          setIsLoading(false);
        });
    };
  
    return (
      <button
        disabled={isLoading}
        className="button hover:bg-red-200 text-red-500 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
        onClick={handleDelete}
      >
        {isLoading ? <FaSpinner className="animate-spin" /> : <FaTrash />}
      </button>
    );
  };
  
  export default BanButton;