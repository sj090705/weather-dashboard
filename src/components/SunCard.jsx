import { useWeather } from '../context/WeatherContext'

export default function SunCard() {
  const { slots, activeSlot } = useWeather()
  const data = slots[activeSlot].data

  if (!data) return null

  return (
    <div className="bg-gray-800 rounded-2xl p-6 text-white h-full flex flex-col justify-between">
      <p className="text-gray-400 text-sm mb-4">Sunrise & Sunset</p>
      <div className="flex items-center gap-3">
      <p className="text-6xl">🌅</p>
      <div>
        <p className="text-gray-400 text-sm">Sunrise</p>
        <p className="text-3xl font-semibold">{data.sunrise}</p>
      </div>
    </div>

    <div className="flex items-center gap-3">
      <p className="text-6xl">🌇</p>
      <div>
        <p className="text-gray-400 text-sm">Sunset</p>
        <p className="text-3xl font-semibold">{data.sunset}</p>
      </div>
    </div>
    </div>
  )
}