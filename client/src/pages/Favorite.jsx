import React from 'react'
import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCircle'
import { useAppContext } from '../context/AppContext'

const Favorite = () => {
  const { favoriteMovies } = useAppContext()
  const navigate = useNavigate()

  return (
    <main className='relative pt-32 pb-28 px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden min-h-[80vh]'>
      <BlurCircle top='150px' left='0px' />
      <BlurCircle bottom='50px' right='50px' />

      <h1 className='text-2xl font-semibold tracking-tight mb-8'>Your Favorite Movies</h1>

      {favoriteMovies.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {favoriteMovies.map((movie) => (
            <MovieCard movie={movie} key={movie._id} />
          ))}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center py-24 px-6 rounded-2xl bg-surface border border-white/10 text-center'>
          <Heart className='w-12 h-12 text-gray-500 mb-3' aria-hidden='true' />
          <h2 className='text-xl font-semibold text-white'>No favorite movies yet</h2>
          <p className='text-sm text-gray-400 mt-1.5 max-w-sm'>
            Tap the heart icon on any movie detail page to save it here for quick booking.
          </p>
          <button
            type='button'
            onClick={() => {
              navigate('/movies')
              window.scrollTo(0, 0)
            }}
            className='mt-6 px-7 py-2.5 text-sm bg-primary hover:bg-primary-dull text-white rounded-full font-medium transition-colors cursor-pointer active:scale-95'
          >
            Explore Movies
          </button>
        </div>
      )}
    </main>
  )
}

export default Favorite
