import React, { useEffect, useState } from 'react'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import { CheckIcon, DeleteIcon, StarIcon } from 'lucide-react'
import { kConverter } from '../../lib/kConverter'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const AddShows = () => {
  const { axios, getToken, user, image_base_url } = useAppContext()
  const currency = import.meta.env.VITE_CURRENCY || '$'

  const [nowPlayingMovies, setNowPlayingMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [dateTimeSelection, setDateTimeSelection] = useState({})
  const [dateTimeInput, setDateTimeInput] = useState('')
  const [showPrice, setShowPrice] = useState('')
  const [addingShow, setAddingShow] = useState(false)
  const [fetchingMovies, setFetchingMovies] = useState(true)

  const fetchNowPlayingMovies = async () => {
    try {
      const { data } = await axios.get('/api/show/now-playing', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) {
        setNowPlayingMovies(data.movies)
      } else {
        toast.error(data.message || 'Failed to fetch movies from TMDB. Check TMDB_API_KEY')
      }
    } catch (error) {
      console.error('Error fetching movies:', error)
      toast.error('Network error while fetching movies')
    } finally {
      setFetchingMovies(false)
    }
  }

  const handleDateTimeAdd = () => {
    if (!dateTimeInput) return
    const [date, time] = dateTimeInput.split('T')
    if (!date || !time) return

    setDateTimeSelection((prev) => {
      const times = prev[date] || []
      if (!times.includes(time)) {
        return { ...prev, [date]: [...times, time] }
      }
      return prev
    })
  }

  const handleRemoveTime = (date, time) => {
    setDateTimeSelection((prev) => {
      const filteredTimes = prev[date].filter((t) => t !== time)
      if (filteredTimes.length === 0) {
        const { [date]: _, ...rest } = prev
        return rest
      }
      return {
        ...prev,
        [date]: filteredTimes,
      }
    })
  }

  const handleSubmit = async () => {
    try {
      if (!selectedMovie || Object.keys(dateTimeSelection).length === 0 || !showPrice) {
        return toast('Missing required fields')
      }

      setAddingShow(true)

      const showsInput = Object.entries(dateTimeSelection).map(([date, time]) => ({ date, time }))

      const payload = {
        movieId: selectedMovie,
        showsInput,
        showPrice: Number(showPrice),
      }

      const { data } = await axios.post('/api/show/add', payload, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })

      if (data.success) {
        toast.success(data.message)
        setSelectedMovie(null)
        setDateTimeSelection({})
        setShowPrice('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error('Submission error:', error)
      toast.error('An error occurred. Please try again.')
    } finally {
      setAddingShow(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchNowPlayingMovies()
    }
  }, [user])

  return !fetchingMovies ? (
    <>
      <Title text1='Add' text2='Shows' />
      <h2 className='mt-8 text-base font-semibold text-white'>Now Playing Movies</h2>

      <div className='overflow-x-auto pb-4'>
        <div className='flex gap-4 mt-4 w-max'>
          {nowPlayingMovies.map((movie) => {
            const isSelected = selectedMovie === movie.id
            return (
              <button
                type='button'
                key={movie.id}
                aria-pressed={isSelected}
                onClick={() => setSelectedMovie(movie.id)}
                className={`relative w-40 text-left cursor-pointer hover:-translate-y-1 transition-all duration-200 rounded-xl p-1.5 bg-surface border ${
                  isSelected
                    ? 'border-primary ring-2 ring-primary/50'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div className='relative rounded-lg overflow-hidden aspect-[2/3] bg-surface-elevated'>
                  <img
                    src={image_base_url + movie.poster_path}
                    alt={movie.title}
                    loading='lazy'
                    className='w-full h-full object-cover brightness-90'
                  />
                  <div className='text-xs flex items-center justify-between p-2 bg-black/75 backdrop-blur-xs w-full absolute bottom-0 left-0 tabular-nums'>
                    <p className='flex items-center gap-1 text-gray-200'>
                      <StarIcon className='w-3.5 h-3.5 text-rating fill-rating' aria-hidden='true' />
                      {movie.vote_average.toFixed(1)}
                    </p>
                    <p className='text-gray-300'>{kConverter(movie.vote_count)}</p>
                  </div>
                </div>
                {isSelected && (
                  <div className='absolute top-3 right-3 flex items-center justify-center bg-primary h-6 w-6 rounded-full shadow'>
                    <CheckIcon className='w-3.5 h-3.5 text-white' strokeWidth={2.5} />
                  </div>
                )}
                <p className='font-medium text-sm text-white truncate mt-2 px-0.5'>
                  {movie.title}
                </p>
                <p className='text-gray-400 text-xs px-0.5 pb-0.5'>{movie.release_date}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Show Price Input */}
      <div className='mt-8'>
        <label htmlFor='show-price' className='block text-sm font-medium text-gray-200 mb-2'>
          Show Price
        </label>
        <div className='inline-flex items-center gap-2 bg-surface border border-white/15 focus-within:border-primary/70 px-3.5 py-2.5 rounded-lg transition-colors'>
          <span className='text-gray-400 text-sm'>{currency}</span>
          <input
            id='show-price'
            min={0}
            type='number'
            value={showPrice}
            onChange={(e) => setShowPrice(e.target.value)}
            placeholder='Enter show price'
            className='outline-none bg-transparent text-sm text-white placeholder:text-gray-500 tabular-nums'
          />
        </div>
      </div>

      {/* Date & Time Selection */}
      <div className='mt-6'>
        <label htmlFor='show-datetime' className='block text-sm font-medium text-gray-200 mb-2'>
          Select Date and Time
        </label>
        <div className='inline-flex flex-wrap items-center gap-3 bg-surface border border-white/15 focus-within:border-primary/70 p-1.5 pl-3.5 rounded-lg transition-colors'>
          <input
            id='show-datetime'
            type='datetime-local'
            value={dateTimeInput}
            onChange={(e) => setDateTimeInput(e.target.value)}
            className='outline-none bg-transparent text-sm text-white'
          />
          <button
            type='button'
            onClick={handleDateTimeAdd}
            className='bg-primary hover:bg-primary-dull text-white px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer'
          >
            Add Time
          </button>
        </div>
      </div>

      {/* Display Selected Times */}
      {Object.keys(dateTimeSelection).length > 0 && (
        <div className='mt-6'>
          <h3 className='text-sm font-medium text-gray-200 mb-2.5'>Selected Date & Time</h3>
          <ul className='space-y-3'>
            {Object.entries(dateTimeSelection).map(([date, times]) => (
              <li key={date}>
                <div className='text-xs font-medium text-gray-400'>{date}</div>
                <div className='flex flex-wrap gap-2 mt-1.5 text-sm'>
                  {times.map((time) => (
                    <div
                      key={time}
                      className='bg-surface border border-primary/50 px-2.5 py-1 flex items-center gap-2 rounded-md tabular-nums'
                    >
                      <span>{time}</span>
                      <button
                        type='button'
                        aria-label={`Remove ${date} ${time}`}
                        onClick={() => handleRemoveTime(date, time)}
                        className='text-gray-400 hover:text-primary transition-colors cursor-pointer'
                      >
                        <DeleteIcon className='w-4 h-4' />
                      </button>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        type='button'
        onClick={handleSubmit}
        disabled={addingShow}
        className={`bg-primary text-white px-8 py-2.5 mt-8 text-sm font-medium rounded-lg transition-colors ${
          addingShow ? 'opacity-60 cursor-not-allowed' : 'hover:bg-primary-dull cursor-pointer active:scale-95'
        }`}
      >
        {addingShow ? 'Adding Show…' : 'Add Show'}
      </button>
    </>
  ) : (
    <Loading />
  )
}

export default AddShows
