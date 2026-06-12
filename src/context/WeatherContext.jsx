import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react'

const WeatherContext = createContext(null)

const DEFAULT_CITIES = [
  { name: 'Delhi',     lat: 28.6517, lon: 77.2219 },
  { name: 'Mumbai',    lat: 19.0760, lon: 72.8777 },
  { name: 'Bangalore', lat: 12.9716, lon: 77.5946 },
]

const makeEmptySlot = ({ name, lat, lon }) => ({
  name,
  lat,
  lon,
  loading: false,
  error: null,
  fetchedAt: null,
  data: null,
})

const TTL_MS = 15 * 60 * 1000

export function WeatherProvider({ children }) {
  const [slots, setSlots] = useState(DEFAULT_CITIES.map(makeEmptySlot))
  const [activeSlot, setActiveSlot] = useState(0)

  const fetchWeather = useCallback(async (index, lat, lon) => {

    setSlots(prev => {
      const slot = prev[index]
      if (slot.data && slot.fetchedAt && Date.now() - slot.fetchedAt < TTL_MS) {
        return prev
      }
      return prev.map((s, i) => i === index ? { ...s, loading: true, error: null } : s)
    })

    try {
      const [forecast, airQuality] = await Promise.all([
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,apparent_temperature,relativehumidity_2m,windspeed_10m,visibility,precipitation,uv_index,weathercode,surface_pressure,&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset&timezone=auto&forecast_days=7`).then(r => r.json()),
        fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&hourly=european_aqi&timezone=auto`).then(r => r.json()),
      ])

      const nowHour = new Date().getHours()
      const data = {
        temperature:   forecast.hourly.temperature_2m[nowHour],
        feelsLike:     forecast.hourly.apparent_temperature[nowHour],
        humidity:      forecast.hourly.relativehumidity_2m[nowHour],
        windSpeed:     forecast.hourly.windspeed_10m[nowHour],
        visibility:    forecast.hourly.visibility[nowHour] / 1000,
        precipitation: forecast.hourly.precipitation[nowHour],
        uvIndex:       forecast.hourly.uv_index[nowHour],
        weatherCode:   forecast.hourly.weathercode[nowHour],
        pressure:      forecast.hourly.surface_pressure[nowHour],
        
        aqi:           airQuality.hourly.european_aqi[nowHour],
        sunrise:       forecast.daily.sunrise[0].split('T')[1],
        sunset:        forecast.daily.sunset[0].split('T')[1],
        forecast: forecast.daily.time.map((date, i) => ({
          day:  new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
          code: forecast.daily.weathercode[i],
          high: forecast.daily.temperature_2m_max[i],
        })),
        hourlyTemps: forecast.hourly.time.slice(0, 24).map((time, i) => ({
          time: time.split('T')[1],
          temp: forecast.hourly.temperature_2m[i],
        })),
        weeklyTemps: forecast.daily.time.map((date, i) => ({
          day:     new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
          maxTemp: forecast.daily.temperature_2m_max[i],
          minTemp: forecast.daily.temperature_2m_min[i],
        })),
      }

      setSlots(prev => prev.map((s, i) =>
        i === index ? { ...s, data, loading: false, fetchedAt: Date.now() } : s
      ))

    } catch (err) {
      setSlots(prev => prev.map((s, i) =>
        i === index ? { ...s, loading: false, error: err.message } : s
      ))
    }
  }, [])

  const replaceSlot = useCallback((index, { name, lat, lon }) => {
    setSlots(prev => prev.map((s, i) =>
      i === index ? makeEmptySlot({ name, lat, lon }) : s
    ))
    fetchWeather(index, lat, lon)
  }, [fetchWeather])

  useEffect(() => {
  fetchWeather(0, DEFAULT_CITIES[0].lat, DEFAULT_CITIES[0].lon)
  }, [fetchWeather])



  return (
    <WeatherContext.Provider value={{ slots, activeSlot, setActiveSlot, fetchWeather, replaceSlot }}>
      {children}
    </WeatherContext.Provider>
  )
}

export const useWeather = () => useContext(WeatherContext)