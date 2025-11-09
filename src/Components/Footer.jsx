import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='mt-2'>
      
      <footer className='bg-gray-800 py-10 '> 
        
        
        <div className='max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-y-8 md:gap-x-12 text-white'>
          
      
          <div className="w-full">
            <h2 className='text-xl font-bold mb-4'>About Us</h2>
         
            <p className='text-gray-300 text-sm leading-relaxed max-w-xs'>
              We are a team comprising of skilled professionals to facilitate the journey towards your departure to your preferred destination swiftly.
            </p>
          </div>
          
      
          <div className="w-full">
            <h2 className='text-xl font-bold mb-4'>Quick Links</h2> 
            <ul className='space-y-2 text-sm'>
              <li><a href="#" className='hover:text-white text-gray-300 transition-colors'>Home</a></li>
              <li><a href="#" className='hover:text-white text-gray-300 transition-colors'>Contact</a></li>
              <li><a href="#" className='hover:text-white text-gray-300 transition-colors'>Services</a></li> 
              <li><a href="#" className='hover:text-white text-gray-300 transition-colors'>Testimonials</a></li>
              <li><a href="#" className='hover:text-white text-gray-300 transition-colors'>About</a></li>
            </ul>
          </div>
          
     
          <div className="w-full"> 
            <h2 className='text-xl font-bold mb-4'>Follow Us</h2> 
            <div className='flex flex-col space-y-2 text-sm'>
              <a href="#" className='flex items-center space-x-2 text-gray-300 hover:text-white transition-colors'>
                <FaFacebook className='text-blue-500 text-lg'/> 
                <span>Facebook</span>
              </a>
              <a href="#" className='flex items-center space-x-2 text-gray-300 hover:text-white transition-colors'>
                <FaTwitter className='text-sky-400 text-lg'/>
                <span>Twitter</span>
              </a>
              <a href="#" className='flex items-center space-x-2 text-gray-300 hover:text-white transition-colors'>
                <FaInstagram className='text-orange-500 text-lg'/> 
                <span>Instagram</span>
              </a> 
            </div>
          </div>
          
        </div>
        
       
        <div className='border-t border-gray-700 mt-10 pt-6 text-gray-400 text-center text-sm px-4'>
          <p>© 2025 GoGlobal. All Rights Reserved.</p>
        </div>
        
      </footer>
    </div>
  )
}

export default Footer