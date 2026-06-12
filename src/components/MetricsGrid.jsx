import { useWeather } from '../context/WeatherContext'

export default function MetricsGrid() {
  const { slots, activeSlot } = useWeather()
  const data = slots[activeSlot].data

  if (!data) return null

  const metrics = [
    { label: 'Humidity',      value: `${data.humidity}%` },
    { label: 'Wind Speed',    value: `${data.windSpeed} km/h` },
    { label: 'UV Index',      value: data.uvIndex },
    { label: 'Visibility',    value: `${data.visibility} km` },
    { label: 'Pressure',      value: `${data.pressure} hPa` },
    { label: 'Precipitation', value: `${data.precipitation} mm` },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {metrics.map(({ label, value }) => (
        <div key={label} className="bg-gray-800 rounded-xl p-3 sm:p-4 text-white transition-transform duration-200 hover:scale-105 hover:shadow-lg cursor-default min-w-0">
          <p className="text-gray-400 text-xs sm:text-sm truncate">{label}</p>
          <p className="text-lg sm:text-xl font-semibold mt-1 truncate">{value}</p>
        </div>
      ))}
    </div>
  )
}