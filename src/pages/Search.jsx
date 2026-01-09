import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';



const API_KEY="928ccd716ff26863b9e4f99ddb915537";
const Search = () => {
    const [city,setCity]=useState("");
    const [data, setData] = useState(null);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState("");
    const [recent,setRecent]=useState([]);


    useEffect(()=>{
        const history=JSON.parse(localStorage.getItem("history"))||[];
    setRecent(history.slice(-5).reverse());    
     },[]);
     
     const handleSearch=(searchCity=city)=>{
     if(!searchCity.trim()){
        setError("Please enter a city name");
        return;
     }
     setLoading(true);
     setError("");
     setData(null);

     fetch( `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&units=metric&appid=${API_KEY}`
     )
     .then((res)=>{
        if(!res.ok)throw new Error ("city not found");
        return res.json();
     })
     .then((result)=>{
        setData(result);
        setLoading(false);

        let history=JSON.parse(localStorage.getItem("history"))||[];
        if(!history.includes(searchCity)){
            history.push(searchCity);
            localStorage.setItem("history",JSON.stringify(history));
            setRecent(history.slice(-5).reverse());

        }
     })
     .catch((err)=>{
        setError(err.message);
        setLoading(false);
     });
     };
    
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-100 to-blue-200'>
        <div className='bg-white shadow-2xl rounded-2xl p-6 w-full max-w-md'>

         <h2 className='text-2xl font-bold text-center text-sky-400 mb-4'>
            Search Weather</h2>

            <input type="text"
            placeholder='Enter city name'
            value={city}
            onChange={(e)=>setCity(e.target.value)}
            onKeyDown={(e)=>e.key==="Enter" && handleSearch()}
            className='w-full border p-2 rounded mb-3 focos:outline-none focus:ring-2 focus:ring-sky-400' />

            <button onClick={()=>handleSearch()}
                className='w-full bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition'>
                    {loading?"Searching...":"Search"}</button>

                    {/* {Error}  */}
                    {error && <p className='text-center text-red-500 mt-3'>{error}</p>}


                    {/* Loader */}

                    {loading && (
                        <p className='text-center mt-3 animate-pulse text-gray-600'>
                            Fetching weather...
                        </p>
                    )}

                    {/* Weather preview */}

                    {data && (
                        <div className='mt-5 border-t pt-4 text-center'>
                            <p className='text-lg font-semibold'>{data.name}</p>
                            <p className='text-gray-700'>{data.main.temp} °C</p>

                            <Link
                            to={`/details/${data.name}`}
                            className='inline-block mt-3 text-sky-600 underline font-medium'>
                                View Full Details
                            </Link>
                        </div>
                    )}

                 {/* Recent Searches   */}
                 {recent.length> 0 && (
                    <div className='mt-6'>
                        <h3 className='font-semibold mb-2 text-gray-700'>
                            Recent Searches
                        </h3>
                        <div className='flex flex-wrap gap-2'>
                            {recent.map((c,i)=>(
                                <button
                                key={i}
                                onClick={()=>handleSearch(c)}
                                className='bg-sky-100 text-sky-600 px-3 py-1 rounded hover:bg-sky-200'>
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>
                 )}
          
        </div> 
       
    </div>
  )
}

export default Search