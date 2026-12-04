import { StarIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import timeFormat from '../lib/timeFormat'
import { useAppContext } from '../context/AppContext'

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()
  const { image_base_url } = useAppContext()

  const goToDetails = () => {
    navigate(`/movies/${movie._id}`)
    window.scrollTo(0, 0)
  }

  return (
    <article className='group flex flex-col justify-between p-3 bg-surface border border-white/10 hover:border-white/20 rounded-2xl hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/30'>
      <div>
        <button
          type='button'
          onClick={goToDetails}
          aria-label={`View details for ${movie.title}`}
          className='block w-full overflow-hidden rounded-xl aspect-[16/10] bg-surface-elevated cursor-pointer'
        >
          <img
            src={image_base_url + movie.backdrop_path}
            alt={movie.title}
            loading='lazy'
            className='w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105'
          />
        </button>

        <h3 className='font-semibold text-base text-white mt-3 truncate' title={movie.title}>
          {movie.title}
        </h3>

        <p className='text-xs text-gray-400 mt-1.5 truncate'>
          {new Date(movie.release_date).getFullYear()} •{' '}
          {movie.genres
            .slice(0, 2)
            .map((genre) => genre.name)
            .join(' | ')}{' '}
          • {timeFormat(movie.runtime)}
        </p>
      </div>

      <div className='flex items-center justify-between mt-4 pt-1 pb-1'>
        <button
          type='button'
          onClick={goToDetails}
          className='px-4 py-2 text-xs text-white bg-primary hover:bg-primary-dull transition-colors duration-200 rounded-full font-medium cursor-pointer active:scale-95'
        >
          Buy Tickets
        </button>

        <p className='flex items-center gap-1 text-sm text-gray-300 pr-1 tabular-nums'>
          <StarIcon className='w-4 h-4 text-rating fill-rating' aria-hidden='true' />
          <span>{movie.vote_average.toFixed(1)}</span>
        </p>
      </div>
    </article>
  )
}

export default MovieCard
