import React, { useEffect, useState } from 'react'
import {  useNavigate, useParams } from 'react-router-dom'


const API_KEY="928ccd716ff26863b9e4f99ddb915537";

const Details = () => {
    const {city} =useParams();
    const navigate=useNavigate();
    const [weather,setWeather]=useState(null);
    const [loading,setLoading]=useState(false);
    const [error,setError]=useState("");

    useEffect(()=>{
        if(!city) return;
        setLoading(true);
        setError("");
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`)
        .then((res)=>{
            if(!res.ok) throw new Error("City not found");
            return res.json();
        })
        .then((data)=>{
            setWeather(data);
            setLoading(false);
        
        })
        .catch((err)=>{
            setError(err.message);
            setLoading(false);
        })
    },[city]);
    if(loading) return <p className='text-center text-lg font-semibold mt-10'>Loading...</p>;
    if(error) return <div className='text-center mt-10 px-4'>
        <p className='text-red-600 text-lg mb-4'>{error}</p>
        <button 
        onClick={()=>navigate("/search")}
        className='bg-sky-500 text-white px-4 py-2 rounded'>Search Again</button>
    </div>
    if(!weather) return null;
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-blue-200 px-4'>
       <div className="w-full max-w-sm sm:max-w-md md:max-w-lg bg-white shadow-2xl rounded-2xl p-5 sm:p-6">
        {/* city */}
        <h2 className='text-2xl sm:text-3xl font-bold text-center text-sky-600 mb-1'>
            {weather.name}
        </h2>
        <p className='text-center text-gray-500 mb-4 capitalize text-sm sm:text-base'>
            {weather.weather[0].description}
        </p>
        <div className='flex justify-center mb-4'>
            <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt=""
            className='w-20 sm:w-24' />
        </div>

        <p className='text-center text-3xl sm:text-4xl font-bold text-gray-800 mb-6'>
            {Math.round(weather.main.temp)} °C
        </p>
         {/* Details grid */}
        <div className='grid grid-cols-2 gap-3 sm:gap-4 text-center text-gray-700 text-sm sm:text-base'>
            <div className='bg-sky-50 p-3 rounded-lg'>
                Humidity
                <p className='font-semibold'>{weather.main.humidity} %</p>
            </div>
            <div className='bg-sky-50 p-3 rounded-lg'>
                Wind
                <p className='font-semibold'>{weather.wind.speed} m/s</p>
            </div>
            <div className='bg-sky-50 p-3 rounded-lg'>
                Max Temp
                <p className='font-semibold'>{weather.main.temp_max} °C</p>
            </div>
            <div className='bg-sky-50 p-3 rounded-lg'>
                Min Temp
                <p className='font-semibold'>{weather.main.temp_min} °C</p>
            </div>
        </div>
        {/* Button */}

        <div className='flex justify-between mt-6'>
            <button onClick={()=>navigate("/search")}
                className='bg-sky-500 text-white px-4 py-2 rounded hover:bg-sky-600 transition '>
                    Search Again
                </button>
        </div>

        </div> 
    </div>
  )
}

export default Details