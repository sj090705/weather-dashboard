import { useState } from 'react'
import { useWeather } from '../context/WeatherContext'

export default function CitySearchModal({ onClose }) {
  const { activeSlot, replaceSlot } = useWeather()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)

  const handleSearch = async(e) => {
    const value = e.target.value
    setQuery(value)
  

    if (value.lenght < 2){
        setResults([])
        return
    }

    if (window.searchTimeout) clearTimeout(window.searchTimeout)

    window.searchTimeout = setTimeout(async () => {
        setSearching(true)
        try {
        const res = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=5&language=en&format=json`
        )
        const data = await res.json()
        setResults(data.results || [])
        } catch {
        setResults([])
        } finally {
        setSearching(false)
        }
    }, 300)
  }

  const handleSelect = (city) => {
    replaceSlot(activeSlot, {
      name: city.name,
      lat: city.latitude,
      lon: city.longitude,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-800 rounded-2xl p-6 w-full max-w-md text-white">
        <div className="flex justify-between items-center mb-4">
          <p className="font-semibold">Change City</p>
          <button onClick={onClose} className="text-gray-400 hover:text-white">✕</button>
        </div>
        <input
          type="text"
          value={query}
          onChange={handleSearch}
          placeholder="Search city..."
          className="w-full bg-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none"
          autoFocus
        />
        {searching && <p className="text-gray-400 text-sm mt-3">Searching...</p>}
        <div className="mt-3 flex flex-col gap-2">
          {results.map((city) => (
            <button
              key={city.id}
              onClick={() => handleSelect(city)}
              className="text-left bg-gray-700 hover:bg-gray-600 rounded-xl px-4 py-3"
            >
              <p className="font-medium">{city.name}</p>
              <p className="text-gray-400 text-sm">{city.admin1}, {city.country}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}



