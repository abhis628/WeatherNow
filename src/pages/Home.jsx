import React, { useState } from 'react'
import {useNavigate} from "react-router-dom";
const Home = () => {
    const [city, setCity] = useState("");
    const navigate=useNavigate();
    
    const papularCities=["Delhi","Mumbai","Patna","Bangalore","Kolkata"];
    

  return (
   <div className='min-h-screen flex flex-col items-center justify-center px-4 text-white
      bg-gradient-to-br from-sky-400 to-blue-600'>

      {/* heading   */}
    <h1 className='text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-center'>WeatherNow 🌦️</h1>

    <p className='mb-6 sm:mb-8 text-base sm:text-lg opacity-90 text-center max-w-md'>
      Get real-time weather updates instantly
    </p>

     
      {/* Main Action Buttons */}
    <div className='flex flex-col sm:flex-row gap-4 mb-8 sm:mb-10 w-full sm:w-auto'>
      <button onClick={()=>navigate("/search")}
        className='bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold
          hover:scale-105 transition w-full sm:w-auto'>
          🔍 Search City
        </button>

        <button onClick={()=>navigate("/login")}
          className='bg-blue-600 px-6 py-3 rounded-lg font-semibold
          hover:scale-105 transition w-full sm:w-auto'>
            Login
          </button>
    </div>

        {/* Popular Cities */}

    <div className='bg-white/20 p-4 sm:p-6 rounded-xl w-full max-w-xs sm:max-w-md'>
    <h2 className='text-lg sm:text-xl font-semibold mb-3 text-center'>
      Popular Cities
    </h2>
      <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
        {papularCities.map((city)=>{
          <button key={city}
          onClick={()=>navigate(`/details/${city}`)}
          className='bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100 text-sm sm:text-base'>
            {city}
          </button>
        })}
      </div>

    </div>    


   </div>
  )
}

export default Home