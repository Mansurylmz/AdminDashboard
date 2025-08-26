import UserModal from '@/components/modal/user-modal'
import UserTable from '@/components/table/user-table'
import React from 'react'

type Props ={
  searchParams:Promise<{show ?:string}>
}

export default async function Users({ searchParams }: Props) {
  // url'deki show parametresini al
  const { show } = await searchParams;

  return (
    <div className="page">
      <h1 className="title">Kullanıcılar</h1>

     
        <UserTable />
      

      {/* show parametresi varsa UserModal'ı göster */}
      {show && <UserModal userId={show} />}
    </div>
  );
}