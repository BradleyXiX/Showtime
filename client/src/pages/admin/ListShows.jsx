import React, { useEffect, useState } from 'react'
import { Film } from 'lucide-react'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import { dateFormat } from '../../lib/dateFormat'
import { useAppContext } from '../../context/AppContext'

const ListShows = () => {
  const currency = import.meta.env.VITE_CURRENCY || '$'
  const { axios, getToken, user } = useAppContext()

  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(true)

  const getAllShows = async () => {
    try {
      const { data } = await axios.get('/api/admin/all-shows', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      setShows(data.shows || [])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      getAllShows()
    }
  }, [user])

  return !loading ? (
    <>
      <Title text1='List' text2='Shows' />
      <div className='max-w-4xl mt-6 overflow-x-auto rounded-xl border border-white/10 bg-surface'>
        {shows.length > 0 ? (
          <table className='w-full border-collapse text-nowrap'>
            <thead>
              <tr className='bg-surface-elevated border-b border-white/10 text-left text-xs uppercase tracking-wider text-gray-400'>
                <th className='py-3 px-4 font-medium pl-5'>Movie Name</th>
                <th className='py-3 px-4 font-medium'>Show Time</th>
                <th className='py-3 px-4 font-medium'>Total Bookings</th>
                <th className='py-3 px-4 font-medium'>Earnings</th>
              </tr>
            </thead>
            <tbody className='text-sm divide-y divide-white/5'>
              {shows.map((show, index) => {
                const count = Object.keys(show.occupiedSeats || {}).length
                return (
                  <tr
                    key={show._id ?? index}
                    className='hover:bg-white/[0.03] transition-colors'
                  >
                    <td className='py-3 px-4 min-w-45 pl-5 font-medium text-white'>
                      {show.movie.title}
                    </td>
                    <td className='py-3 px-4 text-gray-300'>{dateFormat(show.showDateTime)}</td>
                    <td className='py-3 px-4 text-gray-300 tabular-nums'>{count}</td>
                    <td className='py-3 px-4 font-medium text-white tabular-nums'>
                      {currency} {count * show.showPrice}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        ) : (
          <div className='py-14 flex flex-col items-center justify-center text-center px-6'>
            <Film className='w-10 h-10 text-gray-500 mb-3' aria-hidden='true' />
            <p className='text-gray-300 font-medium'>No scheduled shows yet</p>
            <p className='text-gray-500 text-xs mt-1'>Add a showtime from the Add Shows tab.</p>
          </div>
        )}
      </div>
    </>
  ) : (
    <Loading />
  )
}

export default ListShows
