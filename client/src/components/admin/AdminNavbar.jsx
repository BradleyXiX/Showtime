import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'

const AdminNavbar = () => {
  return (
    <header className='flex items-center justify-between px-6 md:px-10 h-16 bg-surface/60 backdrop-blur-md border-b border-white/10'>
      <Link to='/' className='inline-flex items-center'>
        <img src={assets.logo} alt='Showtime' className='w-36 h-auto' />
      </Link>
      <Link
        to='/'
        className='text-xs text-gray-400 hover:text-white border border-white/10 hover:border-white/25 px-3.5 py-1.5 rounded-full transition-colors'
      >
        Back to Storefront
      </Link>
    </header>
  )
}

export default AdminNavbar
