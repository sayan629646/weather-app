import { useState } from "react";
import "./weather.css"
import InfoBox from "./infoBox";
import SearchBox from "./searchBox";
import PersonIcon from '@mui/icons-material/Person';
import { FaReact } from "react-icons/fa";
export default function WeatherInfo() {
    let [weatherInfo, setWeatherInfo] = useState({
        feelsLike: 35.27,
        humidity: 47,
        temp: 25.5,
        temp_max: 30.0,
        temp_min: 20.0,
        name: "kakdwip",
        wind: 3.6,
        weather: "broken clouds",
        visibility: 1000 ,
        lat: 22.5697,
        lon: 88.3697,
        timezone: 19800
    });
    let updateInfo = (res) => {
        setWeatherInfo(res);
    }
    return (
        <>
        <p className="topName">Weather App by Sayan<PersonIcon /></p>
        <div className="weatherInfo">
            <SearchBox update={updateInfo}/><br />
            <InfoBox info={weatherInfo} />
            <p className="reactText"> Built with React ! <FaReact className="reactIcon" /></p>
        </div>
        
        </>
    )
    
}