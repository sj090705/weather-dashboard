import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official/dist/highcharts-react.js'
import { useWeather } from '../context/WeatherContext'
import { getAQIColor } from '../utils/aqiUtils'

// Import and initialize modules this way instead
import 'highcharts/highcharts-more'
import 'highcharts/modules/solid-gauge'

export default function AQICard(){

    const { slots, activeSlot } = useWeather()
    const data = slots[activeSlot].data

    if (!data) return null

    const options = {

    tooltip: { enabled: false },
    plotOptions: {
        solidgauge: {
            dataLabels: {
                enabled: false,
            },
        },
    },

    chart: {
      type: 'solidgauge',
      backgroundColor: 'transparent',
      height: 160,
      width: null,
      margin: [0, 0, 0, 0],
    },
    title: null,
    pane: {
      startAngle: -135,
      endAngle: 135,
      background: [{
        backgroundColor: '#1f2937',
        innerRadius: '60%',
        outerRadius: '100%',
        shape: 'arc',
      }],
    },
    yAxis: {
      min: 0,
      max: 500,
      stops: [
        [0.2, '#00e400'],
        [0.4, '#ffff00'],
        [0.6, '#ff7e00'],
        [0.8, '#ff0000'],
        [1.0, '#8f3f97'],
      ],
      lineWidth: 0,
      tickWidth: 0,
      labels: { enabled: false },
    },
    series: [{
      data: [data.aqi],
      innerRadius: '60%',
      outerRadius: '100%',
      dataLabels: {
      enabled: false,
      format: null,
  },
    }],

    credits: { enabled: false },
    tooltip: { enabled: false },
  }

    return (
        <div className="bg-gray-800 rounded-2xl p-4 sm:p-6 text-white flex flex-col items-center justify-center h-full overflow-hidden">
          <p className="text-gray-400 text-sm mb-2">Air Quality Index</p>
          <div className="w-full">
            <HighchartsReact.default highcharts={Highcharts} options={options} containerProps={{ style: { width: '100%' } }} />
          </div>
          <p className="text-center text-2xl font-bold">{data.aqi}</p>
        </div>
    )
    
}