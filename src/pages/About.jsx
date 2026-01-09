import React from 'react'

const About = () => {
  return (
    <div className='min-h-screen flex items-center justify-center bg-sky-500 px-4 sm:px-6'>
        <div className='w-full  max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-white shadow-lg rounded-xl p-4 sm:p-6 md:p-8'>


            <h1 className='text-2xl sm:text-3xl md:text-4xl  font-bold text-sky-600 mb-4 text-center'> 
               About WeatherNow
            </h1>

            <p className='text-gray-700 mb-4 text-center text-sm sm:text-base'>
                WeatherNow is a simple and fast weather application that provide real-time weather updates for cities around the world.
            </p>

            <ul className='list-disc list-inside text-gray-600 space-y-2 text-sm sm:text-base'>
                <li>🌦️ Real-time weather data</li>
                <li>🔍 Search weather by city name</li>
                <li>🕒 Recent search history</li>
                <li>⚡ Built using React & Tailwind css</li>
            </ul>

        </div>

    </div>
  )
}

export default About