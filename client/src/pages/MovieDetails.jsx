import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import BlurCircle from '../components/BlurCircle'
import { Heart, PlayCircleIcon, StarIcon } from 'lucide-react'
import timeFormat from '../lib/timeFormat'
import DateSelect from '../components/DateSelect'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const MovieDetails = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [show, setShow] = useState(null)

  const {
    shows,
    axios,
    getToken,
    user,
    fetchFavoriteMovies,
    favoriteMovies,
    image_base_url,
  } = useAppContext()

  const isFavorite = Boolean(favoriteMovies.find((movie) => movie._id === id))

  const getShow = async () => {
    try {
      const { data } = await axios.get(`/api/show/${id}`)
      if (data.success) {
        setShow(data)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleFavorite = async () => {
    try {
      if (!user) return toast.error('Please login to proceed')

      const { data } = await axios.post(
        '/api/user/update-favorite',
        { movieId: id },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      )

      if (data.success) {
        await fetchFavoriteMovies()
        toast.success(data.message)
      }
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getShow()
  }, [id])

  return show ? (
    <main className='relative overflow-hidden'>
      {/* Subtle atmospheric backdrop banner fading seamlessly into canvas */}
      {show.movie.backdrop_path && (
        <div
          aria-hidden='true'
          className='pointer-events-none absolute top-0 inset-x-0 h-[460px] -z-10 overflow-hidden'
        >
          <img
            src={image_base_url + show.movie.backdrop_path}
            alt=''
            className='w-full h-full object-cover opacity-20 blur-sm scale-105'
          />
          <div className='absolute inset-0 bg-gradient-to-b from-canvas/40 via-canvas/75 to-canvas' />
        </div>
      )}

      <div className='px-6 md:px-16 lg:px-24 xl:px-44 pt-32 md:pt-44'>
        <div className='flex flex-col md:flex-row gap-10 max-w-6xl mx-auto'>
          <img
            src={image_base_url + show.movie.poster_path}
            alt={show.movie.title}
            className='max-md:mx-auto rounded-2xl h-104 w-70 object-cover ring-1 ring-white/15 shadow-2xl shadow-black/60 shrink-0'
          />

          <div className='relative flex flex-col gap-3.5 justify-center'>
            <BlurCircle top='-100px' left='-100px' />
            <p className='text-xs font-semibold uppercase tracking-widest text-primary'>
              {show.movie.original_language?.toUpperCase() || 'ENGLISH'}
            </p>
            <h1 className='text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight max-w-xl text-balance'>
              {show.movie.title}
            </h1>

            <div className='flex items-center gap-2 text-gray-300 text-sm tabular-nums'>
              <StarIcon className='w-4.5 h-4.5 text-rating fill-rating' aria-hidden='true' />
              <span className='font-medium text-white'>{show.movie.vote_average.toFixed(1)}</span>
              <span className='text-gray-400'>User Rating</span>
            </div>

            <p className='text-gray-300 mt-1 text-sm sm:text-base leading-relaxed max-w-xl'>
              {show.movie.overview}
            </p>

            <p className='text-sm text-gray-400'>
              {timeFormat(show.movie.runtime)} •{' '}
              {show.movie.genres.map((genre) => genre.name).join(', ')} •{' '}
              {show.movie.release_date.split('-')[0]}
            </p>

            <div className='flex items-center flex-wrap gap-3.5 mt-4'>
              <button
                type='button'
                onClick={() => navigate('/#trailers')}
                className='flex items-center gap-2 px-6 py-3 text-sm bg-surface-elevated hover:bg-white/15 border border-white/10 transition-colors rounded-full font-medium cursor-pointer active:scale-95'
              >
                <PlayCircleIcon className='w-5 h-5' aria-hidden='true' />
                Watch Trailer
              </button>
              <a
                href='#dateSelect'
                className='px-8 py-3 text-sm text-white bg-primary hover:bg-primary-dull transition-colors rounded-full font-medium cursor-pointer active:scale-95 shadow-lg shadow-primary/25'
              >
                Buy Tickets
              </a>
              <button
                type='button'
                onClick={handleFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                aria-pressed={isFavorite}
                className='bg-surface-elevated hover:bg-white/15 border border-white/10 p-3 rounded-full transition-colors cursor-pointer active:scale-95'
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isFavorite ? 'fill-primary text-primary' : 'text-gray-200'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {show.movie.casts?.length > 0 && (
          <section className='mt-20'>
            <h2 className='text-xl font-semibold tracking-tight'>Featured Cast</h2>
            <div className='overflow-x-auto no-scrollbar mt-6 pb-4'>
              <div className='flex items-start gap-5 w-max pr-4'>
                {show.movie.casts.slice(0, 12).map((cast, index) => (
                  <div key={cast.id ?? index} className='flex flex-col items-center text-center w-22'>
                    <img
                      src={image_base_url + cast.profile_path}
                      alt={cast.name}
                      loading='lazy'
                      className='rounded-full h-20 w-20 object-cover object-top ring-1 ring-white/15 bg-surface-elevated'
                    />
                    <p className='font-medium text-xs text-gray-200 mt-2.5 line-clamp-2'>
                      {cast.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <DateSelect dateTime={show.dateTime} id={id} />

        {shows.length > 0 && (
          <section className='mt-20'>
            <h2 className='text-xl font-semibold tracking-tight mb-6'>You May Also Like</h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
              {shows.slice(0, 4).map((movie) => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>
            <div className='flex justify-center mt-16'>
              <button
                type='button'
                onClick={() => {
                  navigate('/movies')
                  window.scrollTo(0, 0)
                }}
                className='px-9 py-3 text-sm text-white bg-primary hover:bg-primary-dull transition-colors rounded-full font-medium cursor-pointer active:scale-95'
              >
                Show more
              </button>
            </div>
          </section>
        )}
      </div>
    </main>
  ) : (
    <Loading />
  )
}

export default MovieDetails
