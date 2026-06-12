import React, { useEffect, useRef, useState } from 'react'
import "./Weather.css"
import searchicon from '../assets/search.png'
import clearicon from '../assets/clear.png'
import cloudicon from '../assets/cloud.png'
import rainicon from '../assets/rain.png'
import drizzleicon from '../assets/drizzle.png'
import snowicon from '../assets/snow.png'
import windicon from '../assets/wind.png'
import humdidityicon from '../assets/humidity.png'

const Weather = () => {
    const[weatherdata ,setweathedata] = useState(false);
    const inputRef = useRef();
    const allicons = {
        "01d":clearicon,
        "01n":clearicon,
        "02d":cloudicon,
        "03d":cloudicon,
        "03n":cloudicon,
        "04d":drizzleicon,
        "04n":drizzleicon,
        "09d":rainicon,
        "09n":rainicon,
        "10d":rainicon,
        "10n":rainicon,
        "13d":snowicon,
        "13n":snowicon,
    }
    const search = async(city)=>{
        try {
           const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}&units=metric`;
            const reponse = await fetch(url);
            const data = await reponse.json();
            const icon= allicons[data.weather[0].icon] || clearicon
            setweathedata({
                humidity: data.main.humidity,
                windSpeed:data.wind.speed,
                temperature: Math.floor(data.main.temp),
                location: data.name,
                icon:icon
            }
            )
        } catch (error) {
            
        }
    }

    useEffect(()=> {
        search("Nepal");
    } ,[])

  return (
        <div className='weather'>
            <div className='search-bar'>
                <input ref={inputRef} type="text" placeholder='Search'/>
                <img src={searchicon} alt=''   onClick={() => search(inputRef.current.value)}/>
            </div>

            <img src = {weatherdata.icon} alt= ""  
            className='weather-icon'/>
            <p className='temperature'>{weatherdata.temperature}</p>
            <p className='location'>{weatherdata.location}</p>
            <div className="weatherdata">
                <div className="col">
                    <img src={humdidityicon} alt=''/>
                    <div>
                        <p>{weatherdata.humidity}</p>
                        <span>{weatherdata.location}</span>
                    </div>
                </div>
                <div className="col">
                    <img src={windicon} alt=''/>
                    <div>
                        <p>{weatherdata.windSpeed} km/h</p>
                        <span>Wind speed</span>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Weather
