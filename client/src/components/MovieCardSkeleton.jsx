import React from 'react'

const MovieCardSkeleton = () => {
  return (
    <div
      aria-hidden='true'
      className='flex flex-col justify-between p-3 bg-surface border border-white/10 rounded-2xl animate-pulse'
    >
      <div>
        <div className='rounded-xl aspect-[16/10] w-full bg-white/8' />
        <div className='h-4 w-3/4 bg-white/10 rounded mt-3.5' />
        <div className='h-3 w-1/2 bg-white/8 rounded mt-2.5' />
      </div>
      <div className='flex items-center justify-between mt-5 pt-1'>
        <div className='h-8 w-24 bg-white/10 rounded-full' />
        <div className='h-4 w-10 bg-white/8 rounded' />
      </div>
    </div>
  )
}

export default MovieCardSkeleton
