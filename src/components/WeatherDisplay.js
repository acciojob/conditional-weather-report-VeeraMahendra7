import React from 'react'

const WeatherDisplay = ({data}) => {
  return (
    <span style={{color: data.temperature > 20 ? 'red': 'blue'}}>
        <p>Temperature: {data.temperature}</p>
        <p>Conditions: {data.conditions}</p>
    </span>
  )
}

export default WeatherDisplay
