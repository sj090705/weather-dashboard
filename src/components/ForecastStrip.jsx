import { useWeather } from "../context/WeatherContext";
import { getWeatherInfo } from "../utils/wmoCodeMap";

export default function ForecastStrip() {
    const { slots, activeSlot } = useWeather()
    const data = slots[activeSlot].data

    if(!data) return null;

    return (
    <div className="grid grid-cols-4 lg:grid-cols-7 gap-2 mt-4">
      {data.forecast.map(({ day, code, high }) => {
        const { icon } = getWeatherInfo(code)
        return (
          <div key={day} className="bg-gray-800 rounded-xl p-2 sm:p-3 text-white text-center flex flex-col items-center justify-center transition-all duration-200 hover:scale-105 cursor-default">
            <p className="text-gray-400 text-xs sm:text-sm">{day}</p>
            <div className="text-xl sm:text-2xl my-1 sm:my-2">{icon}</div>
            <p className="text-xs sm:text-sm font-semibold">{high}°C</p>
          </div>
        )
      })}
    </div>
  )

}