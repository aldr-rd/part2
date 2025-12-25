import { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [search, setSearch] = useState('')
  const [countries, setCountries] = useState([])
  const [selectedCountry, setSelectedCountry] = useState(null)

  // !pedicion solo para una vez
  useEffect(() => {
    axios
      .get('https://studies.cs.helsinki.fi/restcountries/api/all')
      .then(response => {
        setCountries(response.data)
      })
  }, [])

  const handleChange = (event) => {
    setSearch(event.target.value)
    setSelectedCountry(null)
  }

  const filteredCountries = countries.filter(country =>
    country.name.common
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div>
      <p>Find countries</p>
      <input value={search} onChange={handleChange} />

      {/* Si hay un pais seleccionado*/}
      {selectedCountry && (
        <CountryDetail country={selectedCountry} />
      )}

      {!selectedCountry && search !== '' && (
        <>
          {filteredCountries.length > 10 && (
            <p>Too many matches, specify another filter</p>
          )}

          {filteredCountries.length >= 2 &&
            filteredCountries.length <= 10 && (
              <ul>
                {filteredCountries.map(country => (
                  <li key={country.cca3}>
                    {country.name.common}
                    <button onClick={() => setSelectedCountry(country)}>Show</button>
                  </li>
                ))}
              </ul>
            )}

          {filteredCountries.length === 1 && (
            <CountryDetail country={filteredCountries[0]} />
          )}
        </>
      )}
    </div>
  )
}

const CountryDetail = ({ country }) => {
  const [weather, setWeather] = useState(null)
  const apiKey = import.meta.env.VITE_WEATHER_KEY
  const capital = country.capital?.[0]
  const lat = country.capitalInfo?.latlng?.[0]
  const lon = country.capitalInfo?.latlng?.[1]

  useEffect(() => {
    if (!lat || !lon) return

    axios
      .get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          lat: lat,
          lon: lon,
          appid: apiKey,
          units: 'metric'
        }
      })
      .then(response => {
        setWeather(response.data)
      })
      .catch(error => {
        console.error('Weather API error:', error)
      })
  }, [capital, apiKey])

  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>Capital: {capital}</p>
      <p>Area: {country.area}</p>

      <h4>Languages:</h4>
      <ul>
        {Object.values(country.languages).map(lang => (
          <li key={lang}>{lang}</li>
        ))}
      </ul>

      <img
        src={country.flags.png}
        alt={`Flag of ${country.name.common}`}
        width={250}
      />

      {weather && (
        <>
          <h3>Weather in {capital}</h3>
          <p>Temperature: {weather.main.temp} °C</p>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
            alt="weather icon"
          />
          <p>Wind: {weather.wind.speed} m/s</p>
        </>
      )}
    </div>
  )
}

export default App