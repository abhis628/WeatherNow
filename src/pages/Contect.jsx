import React, { useState } from 'react'

const Contect = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit=(e)=>{
        e.preventDefault();
        alert("Message sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
    }
  return (
    <div className='min-h-screen flex items-center justify-center bg-sky-100 px-4'>
        <form onSubmit={handleSubmit} className='bg-white shadow-xl rounded-xl p-5 sm:p-6 w-full max-w-sm sm:max-w-md'>
            <h1 className='text-xl sm:text-2xl font-bold text-center text-sky-600 mb-4'>
                Contect Us
            </h1>

           <input type="text"
           placeholder='Your Name'
           value={name}
           onChange={(e)=>setName(e.target.value)}
           required
           className='w-full border p-2 mb-3 rounded text-sm sm-text-base focus:outline-none focus:ring-sky-400' /> 

           <input type="email"
           placeholder='Your Email'
           value={email}
           onChange={(e)=>setEmail(e.target.value)}
           required className='w-full border p-2 mb-3 rounded text-sm sm:text-base focus:outline-none focus:ring-sky-400' />


           <textarea placeholder='Your Message'
           value={message} onChange={(e)=>setMessage(e.target.value)}
           required rows="4" 
           className='w-full border p-2 mb-4 rounded  text-sm sm:text-base focus:outline-none focus:ring-sky-400'/>

           <button className='w-full bg-sky-500 text-white py-2 rounded hover:bg-sky-600 transition text-sm sm:text-base'>
            Send Message
           </button>
           
        </form>
    </div>
  )
}

export default Contect