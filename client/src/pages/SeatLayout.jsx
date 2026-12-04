import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loading from '../components/Loading'
import { ArrowRightIcon, ClockIcon } from 'lucide-react'
import isoTimeFormat from '../lib/isoTimeFormat'
import BlurCircle from '../components/BlurCircle'
import toast from 'react-hot-toast'
import { useAppContext } from '../context/AppContext'

const SeatLayout = () => {
  const { axios, getToken, user } = useAppContext()

  const groupRows = [
    ['A', 'B'],
    ['C', 'D'],
    ['E', 'F'],
    ['G', 'H'],
    ['I', 'J'],
  ]

  const { id, date } = useParams()
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedTime, setSelectedTime] = useState(null)
  const [show, setShow] = useState(null)
  const [occupiedSeats, setOccupiedSeats] = useState([])
  const [isBooking, setIsBooking] = useState(false)

  const getShow = async () => {
    try {
      const { data } = await axios.get(`/api/show/${id}`)
      if (data.success) {
        setShow({
          movie: data.movie,
          dateTime: data.dateTime,
        })
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
      toast.error('Error fetching show data')
    }
  }

  const handleTimeSelect = (item) => {
    setSelectedTime(item)
    setSelectedSeats([])
  }

  const handleSeatClick = (seatId) => {
    if (!selectedTime) {
      return toast('Please select a showtime first')
    }
    if (!selectedSeats.includes(seatId) && selectedSeats.length > 4) {
      return toast('You can select up to 5 seats')
    }
    if (occupiedSeats.includes(seatId)) {
      return toast('This seat is already booked')
    }
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((seat) => seat !== seatId) : [...prev, seatId]
    )
  }

  const renderSeats = (row, count = 9) => (
    <div key={row} className='flex gap-2 mt-2'>
      <div className='flex items-center justify-center gap-2'>
        {Array.from({ length: count }, (_, i) => {
          const seatId = `${row}${i + 1}`
          const isSelected = selectedSeats.includes(seatId)
          const isOccupied = occupiedSeats.includes(seatId)
          return (
            <button
              type='button'
              key={seatId}
              disabled={isOccupied}
              aria-pressed={isSelected}
              aria-label={`Seat ${seatId}${isOccupied ? ', occupied' : isSelected ? ', selected' : ', available'}`}
              onClick={() => handleSeatClick(seatId)}
              className={`h-8 w-8 rounded-md text-[11px] font-medium border transition-all duration-150 tabular-nums ${
                isOccupied
                  ? 'bg-white/10 border-white/10 text-gray-500 cursor-not-allowed'
                  : isSelected
                    ? 'bg-primary border-primary text-white shadow-sm shadow-primary/40 cursor-pointer active:scale-95'
                    : 'bg-surface border-white/20 text-gray-300 hover:border-primary hover:text-white cursor-pointer active:scale-95'
              }`}
            >
              {seatId}
            </button>
          )
        })}
      </div>
    </div>
  )

  const getOccupiedSeats = async () => {
    try {
      const { data } = await axios.get(`/api/booking/seats/${selectedTime.showId}`)
      if (data.success) {
        setOccupiedSeats(data.occupiedSeats)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
    }
  }

  const bookTickets = async () => {
    try {
      if (!user) return toast.error('Please login to proceed')

      if (!selectedTime || !selectedSeats.length) {
        return toast.error('Please select a time and seats')
      }

      setIsBooking(true)
      const { data } = await axios.post(
        '/api/booking/create',
        { showId: selectedTime.showId, selectedSeats },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      )

      if (data.success) {
        window.location.href = data.url
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsBooking(false)
    }
  }

  useEffect(() => {
    getShow()
  }, [id])

  useEffect(() => {
    if (selectedTime) {
      getOccupiedSeats()
    }
  }, [selectedTime])

  const availableTimes = show?.dateTime?.[date] || []
  const canCheckout = Boolean(selectedTime && selectedSeats.length > 0 && !isBooking)

  return show ? (
    <main className='flex flex-col md:flex-row gap-10 px-6 md:px-16 lg:px-24 xl:px-40 py-30 md:pt-44'>
      {/* Available Timings */}
      <aside className='w-full md:w-64 bg-surface border border-white/10 rounded-2xl py-7 px-4 h-max md:sticky md:top-28 shrink-0'>
        <h2 className='text-base font-semibold px-2 text-white'>Available Timings</h2>
        {show.movie?.title && (
          <p className='text-xs text-gray-400 px-2 mt-1 truncate'>{show.movie.title}</p>
        )}

        <div className='mt-5 flex flex-wrap md:flex-col gap-2'>
          {availableTimes.length > 0 ? (
            availableTimes.map((item) => {
              const active = selectedTime?.time === item.time
              return (
                <button
                  type='button'
                  key={item.time}
                  aria-pressed={active}
                  onClick={() => handleTimeSelect(item)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-primary text-white shadow-sm shadow-primary/30'
                      : 'bg-surface-elevated/60 text-gray-300 border border-white/5 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <ClockIcon className='w-4 h-4 shrink-0' aria-hidden='true' />
                  <span className='tabular-nums'>{isoTimeFormat(item.time)}</span>
                </button>
              )
            })
          ) : (
            <p className='text-xs text-gray-500 px-2'>No showtimes available for this date.</p>
          )}
        </div>
      </aside>

      {/* Seats Layout */}
      <section className='relative flex-1 flex flex-col items-center min-w-0'>
        <BlurCircle top='-100px' left='-100px' />
        <BlurCircle bottom='0' right='0' />

        <h1 className='text-2xl font-semibold tracking-tight mb-4'>Select your seat</h1>
        <img src={assets.screenImage} alt='Cinema screen' className='max-w-full' />
        <p className='text-gray-400 text-xs tracking-widest uppercase mb-6'>Screen Side</p>

        {/* Seat Legend */}
        <div
          aria-label='Seat status legend'
          className='flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 mb-6 px-4 py-2 rounded-full bg-surface border border-white/10'
        >
          <span className='flex items-center gap-2'>
            <span className='h-3.5 w-3.5 rounded border border-white/25 bg-surface inline-block' />
            Available
          </span>
          <span className='flex items-center gap-2'>
            <span className='h-3.5 w-3.5 rounded bg-primary border border-primary inline-block' />
            Selected
          </span>
          <span className='flex items-center gap-2'>
            <span className='h-3.5 w-3.5 rounded bg-white/10 border border-white/10 inline-block' />
            Occupied
          </span>
        </div>

        {/* Scrollable seat grid for smaller viewports */}
        <div className='w-full overflow-x-auto pb-4'>
          <div className='flex flex-col items-center mt-4 min-w-max mx-auto px-2'>
            <div className='grid grid-cols-2 md:grid-cols-1 gap-8 md:gap-2 mb-6'>
              {groupRows[0].map((row) => renderSeats(row))}
            </div>

            <div className='grid grid-cols-2 gap-10 sm:gap-12'>
              {groupRows.slice(1).map((group, idx) => (
                <div key={idx}>{group.map((row) => renderSeats(row))}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Selection Summary & Checkout */}
        <div className='w-full max-w-md mt-12 p-4 rounded-2xl bg-surface border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4'>
          <div className='text-center sm:text-left'>
            <p className='text-xs text-gray-400'>
              Selected Seats ({selectedSeats.length}/5)
            </p>
            <p className='text-sm font-medium text-white mt-0.5 tabular-nums'>
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None selected'}
            </p>
          </div>

          <button
            type='button'
            disabled={!canCheckout}
            onClick={bookTickets}
            className={`flex items-center justify-center gap-2 px-7 py-3 text-sm text-white bg-primary rounded-full font-medium transition-all duration-200 shrink-0 ${
              canCheckout
                ? 'hover:bg-primary-dull cursor-pointer active:scale-95 shadow-lg shadow-primary/25'
                : 'opacity-50 cursor-not-allowed'
            }`}
          >
            {isBooking ? 'Processing…' : 'Proceed to Checkout'}
            {!isBooking && <ArrowRightIcon strokeWidth={2.5} className='w-4 h-4' />}
          </button>
        </div>
      </section>
    </main>
  ) : (
    <Loading />
  )
}

export default SeatLayout
