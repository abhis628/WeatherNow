import React from 'react'

const Signup = () => {
  return (
    <div className='h-screen flex items-center justify-center'>
        <form className='border p-6 rounded'>
            <h2 className='text-xl font-bold mb-3'>Sign Up</h2>
            <input type="text " placeholder='Name' className='border p-2 mb-2 w-full' />
            <input type="email" placeholder='Email' className='border p-2 mb-2 w-full' />
            <input type="password" placeholder='password' className='border p-2 mb-2 w-full' />

            <button className='bg-blue-500 text-white px-4 py-2 w-full'>Register</button>
        </form>
    </div>
  )
}

export default Signup