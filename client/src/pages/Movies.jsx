import React, { useMemo, useState } from 'react'
import { Film, Search, X } from 'lucide-react'
import MovieCard from '../components/MovieCard'
import MovieCardSkeleton from '../components/MovieCardSkeleton'
import BlurCircle from '../components/BlurCircle'
import { useAppContext } from '../context/AppContext'

const Movies = () => {
  const { shows, showsLoading } = useAppContext()
  const [query, setQuery] = useState('')

  const filteredShows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return shows
    return shows.filter(
      (movie) =>
        movie.title?.toLowerCase().includes(q) ||
        movie.genres?.some((g) => g.name?.toLowerCase().includes(q))
    )
  }, [shows, query])

  return (
    <main className='relative pt-32 pb-28 px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden min-h-[80vh]'>
      <BlurCircle top='150px' left='0px' />
      <BlurCircle bottom='50px' right='50px' />

      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8'>
        <div>
          <h1 className='text-2xl font-semibold tracking-tight'>Now Showing</h1>
          {!showsLoading && shows.length > 0 && (
            <p className='text-sm text-gray-400 mt-1'>
              {filteredShows.length} {filteredShows.length === 1 ? 'movie' : 'movies'} available
            </p>
          )}
        </div>

        {shows.length > 0 && (
          <div className='relative w-full sm:w-72'>
            <Search
              className='w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none'
              aria-hidden='true'
            />
            <input
              type='search'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search by title or genre…'
              aria-label='Search movies by title or genre'
              className='w-full pl-10 pr-9 py-2.5 text-sm bg-surface border border-white/10 focus:border-primary/60 rounded-full text-white placeholder:text-gray-500 outline-none transition-colors'
            />
            {query && (
              <button
                type='button'
                aria-label='Clear search'
                onClick={() => setQuery('')}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer'
              >
                <X className='w-4 h-4' />
              </button>
            )}
          </div>
        )}
      </div>

      {showsLoading ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {Array.from({ length: 8 }, (_, idx) => (
            <MovieCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredShows.length > 0 ? (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
          {filteredShows.map((movie) => (
            <MovieCard movie={movie} key={movie._id} />
          ))}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center py-24 px-6 rounded-2xl bg-surface border border-white/10 text-center'>
          <Film className='w-12 h-12 text-gray-500 mb-3' aria-hidden='true' />
          <h2 className='text-xl font-semibold text-white'>
            {query ? 'No matching movies' : 'No movies available'}
          </h2>
          <p className='text-sm text-gray-400 mt-1.5 max-w-sm'>
            {query
              ? `We couldn't find any titles matching "${query}".`
              : 'There are no active showtimes scheduled at the moment.'}
          </p>
          {query && (
            <button
              type='button'
              onClick={() => setQuery('')}
              className='mt-5 px-6 py-2 text-sm bg-primary hover:bg-primary-dull text-white rounded-full font-medium transition-colors cursor-pointer'
            >
              Clear Search
            </button>
          )}
        </div>
      )}
    </main>
  )
}

export default Movies
