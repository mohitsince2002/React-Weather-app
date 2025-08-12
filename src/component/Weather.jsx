import React, { useEffect, useState } from 'react'

const Weather = () => {

    const [city, setCity] = useState('delhi')
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("");

    const API_KEY = "16a613d0233d4499b932febba290a7dd ";


    useEffect(() => {
        const controller = new AbortController(); // For cleanup
        const signal = controller.signal;

        const fetchWeather = async () => {
            try {
                setLoading(true);
                setError("");
                setWeather(null);

                const res = await fetch(
                    `https://api.weatherbit.io/v2.0/current?city=${city}&key=${API_KEY}`,
                    { signal }
                );

                if (!res.ok) {
                    throw new Error("Failed to fetch weather data");
                }

                const data = await res.json();
                setWeather(data.data[0]); // Weatherbit returns an array in data.data
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchWeather();

        return () => {
            controller.abort(); // Cleanup
        };
    }, [city, API_KEY]);




    return (

        <div style={{ display: 'flex', margin: 'auto' }}>

            <div style={{ margin: 'auto', justifyContent: 'center', alignItems: 'center', }}>

                <h1>Weather Dashboard</h1>

                <input type="text" value={city} placeholder='Enter City Name' style={{ width: '200px', padding: ' 10px 20px', borderRadius: '8px', marginLeft: '18px'  }}  onChange={(e) => setCity(e.target.value)} />
                <br />
                <button style={{ fontSize: '15px', padding: '5px 10px', marginTop: '10px', justifyContent: 'center', alignItems: 'center', marginLeft: '5rem', borderRadius: '8px', cursor: 'pointer' }}
                    onClick={() => setCity(city)}> Get Weather</button>

                {loading && <p>Loading...</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}

                {weather && (
                    <div style={{ marginTop: "20px" }}>
                        <h2>{weather.city_name}, {weather.country_code}</h2>
                        <p>Temperature: {weather.temp}°C</p>
                        <p>Weather: {weather.weather.description}</p>
                        <p>Humidity: {weather.rh}%</p>
                        <p>Wind Speed: {weather.wind_spd} m/s</p>
                    </div>
                )}


            </div>



        </div>
    )
}

export default Weather
