export const getAQIColor = (aqi) => {
  if (aqi <= 100) return '#00e400'  // good - green
  if (aqi <= 200) return '#ffff00'  // fair - yellow
  if (aqi <= 300) return '#ff7e00'  // moderate - orange
  if (aqi <= 400) return '#ff0000'  // poor - red
  return '#8f3f97'                  // very poor - purple
}