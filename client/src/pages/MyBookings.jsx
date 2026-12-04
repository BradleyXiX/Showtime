import { useEffect, useState } from 'react'
import { Ticket } from 'lucide-react'
import { dummyBookingData } from '../assets/assets'
import Loading from '../components/Loading'
import BlurCircle from '../components/BlurCircle'
import timeFormat from '../lib/timeFormat'
import { dateFormat } from '../lib/dateFormat'
import { Link } from 'react-router-dom'

const MyBookings = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$'

  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const getMyBookings = async () => {
    setBookings(dummyBookingData)
    setIsLoading(false)
  }

  useEffect(() => {
    getMyBookings()
  }, [])

  return !isLoading ? (
    <main className='relative px-6 md:px-16 lg:px-24 xl:px-44 pt-32 md:pt-40 pb-24 min-h-[80vh] overflow-hidden'>
      <BlurCircle top='100px' left='100px' />
      <BlurCircle bottom='0px' left='600px' />

      <h1 className='text-2xl font-semibold tracking-tight mb-6'>My Bookings</h1>

      {bookings.length > 0 ? (
        <div className='space-y-4 max-w-3xl'>
          {bookings.map((item, index) => (
            <article
              key={item._id ?? index}
              className='flex flex-col sm:flex-row justify-between gap-4 bg-surface border border-white/10 hover:border-white/20 transition-colors rounded-2xl p-4 shadow-lg shadow-black/25'
            >
              <div className='flex gap-4'>
                <img
                  src={item.show.movie.poster_path}
                  alt={item.show.movie.title}
                  className='w-20 sm:w-24 aspect-[2/3] object-cover rounded-xl ring-1 ring-white/10 shrink-0'
                />
                <div className='flex flex-col py-0.5'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <h2 className='text-lg font-semibold text-white'>
                      {item.show.movie.title}
                    </h2>
                    <span
                      className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                        item.isPaid
                          ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                      }`}
                    >
                      {item.isPaid ? 'Confirmed' : 'Pending Payment'}
                    </span>
                  </div>
                  <p className='text-gray-400 text-xs mt-1'>
                    {timeFormat(item.show.movie.runtime)}
                  </p>
                  <p className='text-gray-300 text-sm mt-auto pt-3'>
                    {dateFormat(item.show.showDateTime)}
                  </p>
                </div>
              </div>

              <div className='flex flex-col sm:items-end sm:text-right justify-between border-t sm:border-t-0 border-white/10 pt-3 sm:pt-0'>
                <div className='flex items-center sm:justify-end gap-3'>
                  <p className='text-2xl font-semibold text-white tabular-nums'>
                    {currency}
                    {item.amount}
                  </p>
                  {!item.isPaid && (
                    <Link
                      to={item.paymentLink}
                      className='bg-primary hover:bg-primary-dull text-white px-4 py-1.5 text-xs rounded-full font-medium transition-colors cursor-pointer'
                    >
                      Pay Now
                    </Link>
                  )}
                </div>

                <div className='text-xs text-gray-300 space-y-1 mt-3'>
                  <p className='tabular-nums'>
                    <span className='text-gray-400'>Tickets:</span> {item.bookedSeats.length}
                  </p>
                  <p>
                    <span className='text-gray-400'>Seats:</span> {item.bookedSeats.join(', ')}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className='flex flex-col items-center justify-center py-20 px-6 max-w-3xl rounded-2xl bg-surface border border-white/10 text-center'>
          <Ticket className='w-12 h-12 text-gray-500 mb-3' aria-hidden='true' />
          <h2 className='text-xl font-semibold text-white'>No bookings yet</h2>
          <p className='text-sm text-gray-400 mt-1.5'>
            Your reserved tickets and seat details will appear here after checkout.
          </p>
          <Link
            to='/movies'
            className='mt-6 px-7 py-2.5 text-sm bg-primary hover:bg-primary-dull text-white rounded-full font-medium transition-colors'
          >
            Browse Movies
          </Link>
        </div>
      )}
    </main>
  ) : (
    <Loading />
  )
}

export default MyBookings
