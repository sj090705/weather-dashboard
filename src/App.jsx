import './App.css'
import CurrentWeatherCard from './components/CurrentWeatherCard'
import MetricsGrid from './components/MetricsGrid'
import ForecastStrip from './components/ForecastStrip'
import SunCard from './components/SunCard'
import AQICard from './components/AQICard'
import TempChart from './components/TempChart'
import { useWeather } from './context/WeatherContext'
import { useState, useEffect } from 'react'

export default function App() {

  const { slots, activeSlot, setActiveSlot, fetchWeather } = useWeather()
  const [cursor, setCursor] = useState({ x: 0, y: 0 })

  useEffect(() => {
  const move = (e) => setCursor({ x: e.clientX, y: e.clientY })
  window.addEventListener('mousemove', move)
  return () => window.removeEventListener('mousemove', move)
}, [])

  const handleSlotChange = (index) => {
    setActiveSlot(index)
    const slot = slots[index]
    if (!slot.data && !slot.loading) {
      fetchWeather(index, slot.lat, slot.lon)
    }
  }

  return (
    <div className="min-h-screen p-6 overflow-x-hidden" style={{ background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1b2a 50%, #0a0f1e 100%)' }}>

      <div
        className="custom-cursor"
        style={{ left: cursor.x - 10, top: cursor.y - 10 }}
      />

      <div className="flex flex-wrap gap-3 mb-6">
        {slots.map((slot, i) => (
          <button
            key={i}
            onClick={() => handleSlotChange(i)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              activeSlot === i
                ? 'bg-blue-500 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {slot.name}
          </button>
        ))}
      </div>

      <div className='parent'>

        <div className="div1" style ={{height: '100%'}}><CurrentWeatherCard /></div>
        <div className="div11"><MetricsGrid /></div>
        <div className="div12"><ForecastStrip /></div>
        <div className="div13"><TempChart /></div>
        <div className="div14">
          <div className='div141'><SunCard /></div>
          <div className='div141'><AQICard /></div>
        </div>
        

      </div>
    </div>
  )
}
