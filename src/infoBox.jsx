import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Sunny from "../image/sunny.avif";
import Rainy from "../image/rainny.avif";
import Cloudy from "../image/Cloudy.avif";
import Snowy from "../image/Snowy.avif";
import Fog from "../image/Fog.webp";
import Thunderstorm from "../image/Thunderstorm.jpg";

import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import AirIcon from '@mui/icons-material/Air';
import VisibilityIcon from '@mui/icons-material/Visibility';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import DeviceThermostatIcon from '@mui/icons-material/DeviceThermostat';

import "./weather.css"
export default function InfoBox({ info }) {
  let weatherImg = Sunny;
  let bodyClass = "sunnyBody";
  if (info.weather.toLowerCase().includes("sunny")) {
    weatherImg = Sunny;
    bodyClass = "sunnyBody";
}
else if (info.weather.toLowerCase().includes("cloud")) {
    weatherImg = Cloudy;
    bodyClass = "cloudyBody";
}
else if (info.weather.toLowerCase().includes("rain")) {
    weatherImg = Rainy;
    bodyClass = "rainyBody";
}
else if (info.weather.toLowerCase().includes("snow")) {
    weatherImg = Snowy;
    bodyClass = "snowyBody";
}
else if (info.weather.toLowerCase().includes("haze")) {
    weatherImg = Fog;
    bodyClass = "fogBody";
}
else if (info.weather.toLowerCase().includes("thunder")) {
    weatherImg = Thunderstorm;
    bodyClass = "thunderBody";
}

document.body.className = bodyClass;

  let utc = new Date().getTime() +
    new Date().getTimezoneOffset() * 60000;

  let cityTime = new Date(utc + info.timezone * 1000);

  let weatherTime = cityTime.toLocaleTimeString(
    "en-US",
    {
      hour: "numeric",
      minute: "numeric",
      hour12: true
    }
  );


  return (
    <Card className= "infomain" >
      <div className="weatherImageBox">
        <CardMedia
          className='imagebox'
          component="img"
          alt={info.weather}
          height="230"
          image={weatherImg}
        />
        <div className="tempOverlay">
          {Math.round(info.temp)}&deg;C
        </div>
          <div className="tempoverlay1">
            {info.weather}
          </div>
          <div className="tempoverlay2">
            <p> {weatherTime} </p>
          </div>
      </div>
      <div className='infoName' >
          {info.name}
        </div>
      <CardContent className='infobox'>
        

        <Typography className='info' component="div" variant="body2" sx={{ color: 'text.secondary' }}>
          <p className='infotxt'> <DeviceThermostatIcon  fontSize="small"/> FeelsLike </p> <p>{info.feelsLike}&deg;C </p>
        </Typography>
        <Typography className='info' component="div" variant="body2" sx={{ color: 'text.secondary' }}>
          <p className='infotxt'> <WaterDropIcon  fontSize="small"/> humidity </p> <p > {info.humidity} % </p>
        </Typography>
        <Typography className='info' component="div" variant="body2" sx={{ color: 'text.secondary' }}>
          <p className='infotxt'>lat / lon</p> <p> <span> {info.lat}&deg;N </span><span>{info.lon}&deg;E</span> </p>
        </Typography>
        <Typography className='info' component="div" variant="body2" sx={{ color: 'text.secondary' }}>
          <p className='infotxt'> <AirIcon  fontSize="small"/> Wind </p> <p> {info.wind} km/h </p>
        </Typography>
        <Typography className='info' component="div" variant="body2" sx={{ color: 'text.secondary' }}>
          <p className='infotxt'> <VisibilityIcon  fontSize="small"/> visibility </p><p> {Math.round(info.visibility / 1000)} km </p>
        </Typography>
        <Typography className='info' component="div" variant="body2" sx={{ color: 'text.secondary' }}>
          <p > <span><ArrowDownwardIcon  fontSize="small"/>{Math.round(info.temp_min)}&deg;C &nbsp;</span> <span><ArrowUpwardIcon fontSize="small"/>{Math.round(info.temp_max)}&deg;C</span></p>
        </Typography>
      </CardContent>
 </Card>
  );

}
