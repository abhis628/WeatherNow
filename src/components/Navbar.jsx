import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  return (
   <nav className='bg-sky-600 text-white shadow-md'>
    <div className='max-w-7xl mx-auto px-4 py-3 flex justify-between items-center'>
     <h1 className='text-xl font-bold'>WeatherNow</h1>
     {/* desktop menu */}
     <div className='hidden md:flex space-x-6 font-medium'>
          <NavLink to="/" className="hover:text-yellow-300">Home</NavLink>
          <NavLink to="/search" className="hover:text-yellow-300">Search</NavLink>
          <NavLink to="/about" className="hover:text-yellow-300">About</NavLink>
           <NavLink to="/contect" className="hover:text-yellow-300">Contect</NavLink>
          <NavLink to="/login" className="hover:text-yellow-300">Login</NavLink>
          <NavLink to="/signup" className="hover:text-yellow-300">SignUp</NavLink>
     </div>

{/* mobile button */}
<button className='md:hidden text-2xl' onClick={()=>setOpen(!open)}>
      ☰ 
</button>
    </div>

    {/* mobile menu */}
      {open && (
        <div className='md:hidden bg-sky-700 px-4 pb-4 space-x-2'>
          <NavLink onClick={()=>setOpen(false)} to="/" className="block">Home</NavLink>
           <NavLink onClick={()=>setOpen(false)} to="/search" className="block">Search</NavLink>
            <NavLink onClick={()=>setOpen(false)} to="/about" className="block">About</NavLink>
             <NavLink onClick={()=>setOpen(false)} to="/contect" className="block">Contect</NavLink>
              <NavLink onClick={()=>setOpen(false)} to="/login" className="block">Login</NavLink>
               <NavLink onClick={()=>setOpen(false)} to="/signup" className="block">SignUp</NavLink>
        </div>
      )}
   </nav>
  )
}

export default Navbar