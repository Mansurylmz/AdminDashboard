import { GoSearch } from 'react-icons/go'

const Input = () => {
  return (
    <form className='flex items-center gap-2 text-gray-500'>
        <button>
        <GoSearch/>
        </button>
        <input type="text" placeholder='Ara' className='outline-none p-1' />
        </form>

  )
}

export default Input