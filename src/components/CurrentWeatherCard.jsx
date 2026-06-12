import { useWeather } from '../context/WeatherContext'
import { getWeatherInfo } from '../utils/wmoCodeMap'
import { useState } from 'react'
import CitySearchModal from './CitySearchModal'
import { getAQIColor } from '../utils/aqiUtils'

export default function CurrentWeatherCard() {
  const { slots, activeSlot } = useWeather()
  const slot = slots[activeSlot]
  const data = slot.data
  const [showModal, setShowModal] = useState(false)

  if (slot.loading) return <div className="text-white p-4">Loading...</div>
  if (slot.error)   return <div className="text-red-400 p-4">{slot.error}</div>
  if (!data)        return null

  const { label, icon } = getWeatherInfo(data.weatherCode)

  return (
  <div className="bg-gray-800 rounded-2xl p-4 sm:p-8 text-white h-full flex flex-col justify-between" style={{ background: 'linear-gradient(135deg, #1e3a5f 0%, #1e293b 100%)' }}>
  
  {/* Top section */}
  <div className="flex items-center gap-2">
    <p className="text-xl font-bold">{slot.name}</p>
    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getAQIColor(data.aqi) }}></div>
  </div>

  {/* Middle section */}
  <div className="flex flex-col items-center text-center">
    <div className="text-5xl sm:text-8xl my-4">{icon}</div>
    <p className="text-4xl sm:text-6xl font-bold text-blue-300">{data.temperature}°C</p>
    <p className="text-gray-400 text-base sm:text-lg mt-2">{label}</p>
    <p className="text-gray-500 text-sm mt-1">Feels like {data.feelsLike}°C</p>
  </div>

  {/* Bottom section */}
  <button
    onClick={() => setShowModal(true)}
    className="w-full bg-gray-700 hover:bg-gray-600 text-sm px-4 py-3 rounded-full transition-colors"
  >
    Change City
  </button>

  {showModal && <CitySearchModal onClose={() => setShowModal(false)} />}
</div>


  )
}
