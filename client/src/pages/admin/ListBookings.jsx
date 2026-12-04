import React, { useEffect, useState } from 'react'
import { Ticket } from 'lucide-react'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import { dateFormat } from '../../lib/dateFormat'
import { useAppContext } from '../../context/AppContext'

const ListBookings = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$'
  const { axios, getToken, user } = useAppContext()

  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const getAllBookings = async () => {
    try {
      const { data } = await axios.get('/api/admin/all-bookings', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      setBookings(data.bookings || [])
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      getAllBookings()
    }
  }, [user])

  return !isLoading ? (
    <>
      <Title text1='List' text2='Bookings' />
      <div className='max-w-5xl mt-6 overflow-x-auto rounded-xl border border-white/10 bg-surface'>
        {bookings.length > 0 ? (
          <table className='w-full border-collapse text-nowrap'>
            <thead>
              <tr className='bg-surface-elevated border-b border-white/10 text-left text-xs uppercase tracking-wider text-gray-400'>
                <th className='py-3 px-4 font-medium pl-5'>User Name</th>
                <th className='py-3 px-4 font-medium'>Movie Name</th>
                <th className='py-3 px-4 font-medium'>Show Time</th>
                <th className='py-3 px-4 font-medium'>Seats</th>
                <th className='py-3 px-4 font-medium'>Amount</th>
              </tr>
            </thead>
            <tbody className='text-sm divide-y divide-white/5'>
              {bookings.map((item, index) => (
                <tr key={item._id ?? index} className='hover:bg-white/[0.03] transition-colors'>
                  <td className='py-3 px-4 min-w-40 pl-5 font-medium text-white'>
                    {item.user.name}
                  </td>
                  <td className='py-3 px-4 text-gray-200'>{item.show.movie.title}</td>
                  <td className='py-3 px-4 text-gray-300'>{dateFormat(item.show.showDateTime)}</td>
                  <td className='py-3 px-4 text-gray-300 tabular-nums'>
                    {Object.keys(item.bookedSeats)
                      .map((seat) => item.bookedSeats[seat])
                      .join(', ')}
                  </td>
                  <td className='py-3 px-4 font-medium text-white tabular-nums'>
                    {currency} {item.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className='py-14 flex flex-col items-center justify-center text-center px-6'>
            <Ticket className='w-10 h-10 text-gray-500 mb-3' aria-hidden='true' />
            <p className='text-gray-300 font-medium'>No bookings found</p>
            <p className='text-gray-500 text-xs mt-1'>
              Customer seat reservations will appear here once booked.
            </p>
          </div>
        )}
      </div>
    </>
  ) : (
    <Loading />
  )
}

export default ListBookings
