import { ArrowRight, Film } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import BlurCircle from './BlurCircle'
import MovieCard from './MovieCard'
import MovieCardSkeleton from './MovieCardSkeleton'
import { useAppContext } from '../context/AppContext'

const FeaturedSection = () => {
  const navigate = useNavigate()
  const { shows, showsLoading } = useAppContext()

  return (
    <section className='px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden'>
      <div className='relative flex items-center justify-between pt-20 pb-8'>
        <BlurCircle top='0' right='-80px' />
        <h2 className='text-white font-semibold text-xl tracking-tight'>Now Showing</h2>
        <button
          type='button'
          onClick={() => {
            navigate('/movies')
            window.scrollTo(0, 0)
          }}
          className='group flex items-center gap-1.5 text-sm text-gray-300 hover:text-white transition-colors cursor-pointer'
        >
          View All
          <ArrowRight className='group-hover:translate-x-1 transition-transform duration-200 w-4 h-4' />
        </button>
      </div>

      {showsLoading ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4'>
          {Array.from({ length: 4 }, (_, idx) => (
            <MovieCardSkeleton key={idx} />
          ))}
        </div>
      ) : shows.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4'>
          {shows.slice(0, 4).map((show) => (
            <MovieCard key={show._id} movie={show} />
          ))}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center py-16 px-6 rounded-2xl bg-surface border border-white/10 text-center'>
          <Film className='w-10 h-10 text-gray-500 mb-3' aria-hidden='true' />
          <p className='text-gray-300 font-medium'>No active showtimes right now</p>
          <p className='text-gray-500 text-sm mt-1'>Check back soon for upcoming releases.</p>
        </div>
      )}

      {shows.length > 0 && (
        <div className='flex justify-center mt-16'>
          <button
            type='button'
            onClick={() => {
              navigate('/movies')
              window.scrollTo(0, 0)
            }}
            className='px-9 py-3 text-sm text-white bg-primary hover:bg-primary-dull transition-colors duration-200 rounded-full font-medium cursor-pointer active:scale-95'
          >
            Show more
          </button>
        </div>
      )}
    </section>
  )
}

export default FeaturedSection
