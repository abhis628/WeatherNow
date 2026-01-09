import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-sky-600 text-white mt-auto'>
        <div className='max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row gap-4 justify-between items-center text-center md:text-left'>
            <p className='text-sm'>
              © {new Date().getFullYear()} WeatherNow. All rights reserved.  
            </p>

            <p className='text-sm '>
                Built with ❤️ using React & Tailwind css
            </p>

              <div className='flex space-x-4 mt-2 md:mt-0'>
                <a href="#" className='hover:text-yellow-300'>Privacy</a>
                <a href="#" className='hover:text-yellow-300'>Terms</a>
                <a href="/contect" className='hover:text-yellow-300'>Contect</a>
              </div>

        </div>

    </footer>
  )
}

export default Footer