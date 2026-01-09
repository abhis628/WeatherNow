import React from 'react'

const Login = () => {
  return (
    <div className='h-screen flex items-center justify-center'>
        <form className='border p-6 rounded'>
            <h2 className='text-xl font-bold mb-3'>Login</h2>
            <input type="email" placeholder='Email' className='border p-2 mb-2 w-full' />
            <input type="password" placeholder='Password' className='border p-2 mb-2 w-full' />

            <button className='bg-green-500 text-white px-4 py-2 w-full'>Login</button>
        </form>
    </div>
  )
}

export default Login