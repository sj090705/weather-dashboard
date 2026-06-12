import { useState } from 'react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official/dist/highcharts-react.js'
import { useWeather } from '../context/WeatherContext'

export default function TempChart() {
  const { slots, activeSlot } = useWeather()
  const data = slots[activeSlot].data
  const [view, setView] = useState('24h')

  if(!data) return null;

  const is24h = view === '24h'
  const categories = is24h
    ? data.hourlyTemps.map(d => d.time)
    : data.weeklyTemps.map(d => d.day)
  const seriesData = is24h
    ? data.hourlyTemps.map(d => d.temp)
    : data.weeklyTemps.map(d => d.maxTemp)

  const options = {
    chart: {type: 'areaspline', backgroundColor: 'transparent', height: 200, width: null},
    title: null,
    xAxis: { categories, labels: { style: { color: '#9ca3af' } }, lineColor: 'transparent', tickColor: 'transparent' },
    yAxis: { title: null, gridLineColor: '#1f2937', labels: { style: { color: '#9ca3af' } } },
    series: [{ name: 'Temp °C', data: seriesData, color: '#3b82f6', fillOpacity: 0.2 }],
    legend: { enabled: false },
    credits: { enabled: false },
    tooltip: { valueSuffix: '°C' },
  }

  return (
    <div className="bg-gray-800 rounded-2xl p-4 sm:p-6 text-white mt-4 overflow-hidden">
      <div className="flex justify-between items-center mb-4">
        <p className="text-gray-400 text-sm">Temperature</p>
        <div className="flex gap-2">
          <button
            onClick={() => setView('24h')}
            className={`text-sm px-3 py-1 rounded-full ${view === '24h' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400'}`}
          >24h</button>
          <button
            onClick={() => setView('7d')}
            className={`text-sm px-3 py-1 rounded-full ${view === '7d' ? 'bg-blue-500 text-white' : 'bg-gray-700 text-gray-400'}`}
          >7 days</button>
        </div>
      </div>
      <HighchartsReact.default highcharts={Highcharts} options={options} containerProps={{ style: { width: '100%' } }} />
    </div>
  )
}
