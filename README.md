# Weather Dashboard

A modern, responsive weather dashboard built with React and Vite. Track real-time weather conditions for multiple cities with a clean dark UI, interactive charts, and air quality data — all powered by the free [Open-Meteo API](https://open-meteo.com/).

![Weather Dashboard](src/assets/hero.png)

---

## Features

- **Multi-city tracking** — monitor up to 3 cities simultaneously with tab switching
- **Current conditions** — temperature, feels-like, and weather description with emoji icons
- **7-day forecast** — daily high temperatures with weather icons
- **Interactive charts** — toggle between 24-hour hourly and 7-day temperature views (Highcharts area spline)
- **Air Quality Index** — real-time AQI gauge with color-coded scale (green → purple)
- **Detailed metrics** — humidity, wind speed, UV index, visibility, pressure, and precipitation
- **Sunrise & sunset times**
- **City search** — search and add any city worldwide via geocoding autocomplete
- **Smart caching** — weather data cached with a 15-minute TTL to reduce API calls
- **Custom cursor** — subtle circle cursor effect
- **Fully responsive** — adapts to mobile, tablet, and desktop

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS 4 |
| Charts | Highcharts 13 + highcharts-react-official |
| Weather Data | Open-Meteo Forecast API |
| Air Quality | Open-Meteo Air Quality API |
| Geocoding | Open-Meteo Geocoding API |
| Linting | ESLint 10 |
| Testing | Playwright |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd weather_app/weather-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
weather-dashboard/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── CurrentWeatherCard.jsx   # Main weather card with temp & icon
│   │   ├── MetricsGrid.jsx          # Humidity, wind, UV, visibility, etc.
│   │   ├── ForecastStrip.jsx        # 7-day forecast row
│   │   ├── TempChart.jsx            # Highcharts hourly/weekly chart
│   │   ├── SunCard.jsx              # Sunrise & sunset times
│   │   ├── AQICard.jsx              # Air quality gauge
│   │   └── CitySearchModal.jsx      # Geocoding search modal
│   ├── context/
│   │   └── WeatherContext.jsx       # Global state, API calls, caching
│   ├── utils/
│   │   ├── wmoCodeMap.js            # WMO code → label + emoji mappings
│   │   └── aqiUtils.js              # AQI value → color mappings
│   ├── App.jsx                      # Root layout & city switcher
│   └── main.jsx                     # Entry point
├── vite.config.js
└── package.json
```

---

## API Reference

This project uses the **Open-Meteo** APIs — no API key required.

| API | Purpose |
|---|---|
| `api.open-meteo.com/v1/forecast` | Hourly & daily weather data |
| `air-quality-api.open-meteo.com/v1/air-quality` | European AQI data |
| `geocoding-api.open-meteo.com/v1/search` | City name → coordinates |

---

## Default Cities

The dashboard loads **Delhi**, **Mumbai**, and **Bangalore** on startup. Any city slot can be replaced using the **Change City** button to search worldwide.

---

## Scripts

```bash
npm run dev       # Start Vite dev server
npm run build     # Production build
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## License

MIT
