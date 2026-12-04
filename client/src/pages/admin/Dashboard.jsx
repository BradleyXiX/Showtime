import {
  ChartLineIcon,
  CircleDollarSignIcon,
  PlayCircleIcon,
  StarIcon,
  UsersIcon,
} from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import BlurCircle from '../../components/BlurCircle'
import { dateFormat } from '../../lib/dateFormat'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const Dashboard = () => {
  const { axios, getToken, user, image_base_url } = useAppContext()
  const currency = import.meta.env.VITE_CURRENCY || '$'

  const [dashboardData, setDashboardData] = useState({
    totalBookings: 0,
    totalRevenue: 0,
    activeShows: [],
    totalUser: 0,
  })
  const [loading, setLoading] = useState(true)

  const dashboardCards = [
    { title: 'Total Bookings', value: dashboardData.totalBookings || '0', icon: ChartLineIcon },
    {
      title: 'Total Revenue',
      value: `${currency}${dashboardData.totalRevenue || 0}`,
      icon: CircleDollarSignIcon,
    },
    { title: 'Active Shows', value: dashboardData.activeShows.length || '0', icon: PlayCircleIcon },
    { title: 'Total Users', value: dashboardData.totalUser || '0', icon: UsersIcon },
  ]

  const fetchDashboardData = async () => {
    try {
      const { data } = await axios.get('/api/admin/dashboard', {
        headers: { Authorization: `Bearer ${await getToken()}` },
      })
      if (data.success) {
        setDashboardData(data.dashboardData)
        setLoading(false)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
      toast.error('Error fetching dashboard data')
    }
  }

  useEffect(() => {
    if (user) {
      fetchDashboardData()
    }
  }, [user])

  return !loading ? (
    <>
      <Title text1='Admin' text2='Dashboard' />

      <div className='relative mt-6 max-w-5xl'>
        <BlurCircle top='-100px' left='0' />
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {dashboardCards.map((card, index) => (
            <div
              key={index}
              className='flex items-center justify-between p-4 bg-surface border border-white/10 rounded-xl shadow-md shadow-black/20'
            >
              <div>
                <p className='text-xs text-gray-400'>{card.title}</p>
                <p className='text-2xl font-semibold text-white mt-1 tabular-nums'>
                  {card.value}
                </p>
              </div>
              <div className='p-2.5 rounded-lg bg-primary/15 text-primary'>
                <card.icon className='w-5 h-5' aria-hidden='true' />
              </div>
            </div>
          ))}
        </div>
      </div>

      <h2 className='mt-10 text-lg font-semibold text-white'>Active Shows</h2>
      <div className='relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-4 max-w-5xl'>
        <BlurCircle top='100px' left='-10%' />
        {dashboardData.activeShows.length > 0 ? (
          dashboardData.activeShows.map((show) => (
            <article
              key={show._id}
              className='rounded-xl overflow-hidden pb-3 bg-surface border border-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-black/25'
            >
              <img
                src={image_base_url + show.movie.poster_path}
                alt={show.movie.title}
                loading='lazy'
                className='h-60 w-full object-cover'
              />
              <p className='font-medium text-white px-3 pt-3 truncate' title={show.movie.title}>
                {show.movie.title}
              </p>
              <div className='flex items-center justify-between px-3 mt-1.5'>
                <p className='text-base font-semibold text-white tabular-nums'>
                  {currency} {show.showPrice}
                </p>
                <p className='flex items-center gap-1 text-xs text-gray-300 tabular-nums'>
                  <StarIcon className='w-3.5 h-3.5 text-rating fill-rating' aria-hidden='true' />
                  {show.movie.vote_average.toFixed(1)}
                </p>
              </div>
              <p className='px-3 pt-2 text-xs text-gray-400'>{dateFormat(show.showDateTime)}</p>
            </article>
          ))
        ) : (
          <div className='col-span-full py-12 flex flex-col items-center justify-center bg-surface border border-white/10 rounded-xl'>
            <PlayCircleIcon className='w-10 h-10 text-gray-500 mb-3' aria-hidden='true' />
            <p className='text-gray-400 text-sm'>No active shows available at the moment.</p>
          </div>
        )}
      </div>
    </>
  ) : (
    <Loading />
  )
}

export default Dashboard
