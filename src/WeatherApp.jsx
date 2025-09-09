import { useState } from "react"
import SearchBox from "./SearchBox"
import InfoBox from "./infoBox"

export default function WeatherApp(){
    const [weatherInfo, setWeatherInfo] =useState({
          city: "Bhiwandi",
        feelsLike: 31.73,
        humidity: 60,
        temp: 29.4,
        tempMax: 29.4,
        tempMin: 29.4,
        weather: "scattered clouds"
    });

    let updateInfo = (result) => {
        setWeatherInfo(result);

    };

    return(
        <div style={{
            textAlign: "center"
        }}>
            <h1 style={{fontSize: '2.5rem', fontWeight: 'bold', }}>⛅ Sky Tracker</h1>

            <SearchBox updateInfo={updateInfo} />
            <InfoBox info={weatherInfo} />

        </div>
    )
}