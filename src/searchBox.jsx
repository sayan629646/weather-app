import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';
import "./weather.css"
import SearchIcon from '@mui/icons-material/Search';
export default function SearchBox({update}) {
    let [cities, setCities] = useState("");

    const URL = "https://api.openweathermap.org/data/2.5/weather?";
    const api_key = "66d6461316ac6e329f42ac40cf074c0f";
    const link = `${URL}q=${cities}&appid=${api_key}&units=metric`;

    let weatherData = async () => {
        let res = await fetch(link);
        let jsonData = await res.json();
        console.log(jsonData);
        let weatherResult ={
            feelsLike: jsonData.main.feels_like,
            humidity: jsonData.main.humidity,
            temp: jsonData.main.temp,
            temp_max: jsonData.main.temp_max,
            temp_min: jsonData.main.temp_min,
            name: jsonData.name,
            wind: jsonData.wind.speed,
            weather: jsonData.weather[0].description,
            visibility: jsonData.visibility,
            lat: jsonData.coord.lat,
            lon: jsonData.coord.lon,
            timezone: jsonData.timezone
        }
        console.log(weatherResult);
        return weatherResult;
    }



    let handleChange = (e) => {
        setCities(e.target.value)
    }
    let handleSubmit = async (e) => {
        e.preventDefault();
        console.log(cities);
        let resinfo = await weatherData();
        update(resinfo)
        setCities("");
    }
    return (
        <div className="searchBar" >
            <form onSubmit={handleSubmit}>
                <TextField className='search' id="standard-basic" label="Search" variant="standard" required value={cities} onChange={handleChange} />
                <div className="btn">
                    <button className='sbtn'  type='submit'>  <SearchIcon fontSize='small'/>Check</button>
                </div>

            </form>
        </div>
    )
}