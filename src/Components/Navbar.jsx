import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
const Navbar = () => {
  const navigate=useNavigate();
  const handleLoginClick=()=>{
    navigate('/login')
  }
  return (
    <nav className='fixed top-0 right-0 left-0  z-50 bg-[#454545]'>
        <div className='container flex justify-between items-center px-4 h-16'>
        <h3 className='text-2xl  font-bold text-white'>EdConnect</h3>
        <div className='space-x-4 font-bold items-center text-white flex '>
            <Link to='/' className='px-4 py-2 hover:bg-gray-600 rounded-2xl'>Home</Link>
            <Link to="/about"className='px-4 py-2 hover:bg-gray-600 rounded-2xl'>About </Link>
            <Link to="/services"className='px-4 py-2 hover:bg-gray-600 rounded-2xl'>Services</Link>
            <Link to="/testimonials"className='px-4 py-2 hover:bg-gray-600 rounded-2xl'>Testimonials</Link>
            <Link to="/destinations"className='px-4 py-2 hover:bg-gray-600 rounded-2xl'>Destinations</Link>
            <button className='px-6 py-2 border bg-gray-600 rounded-3xl cursor-pointer hover:bg-blue-800'
           onClick={handleLoginClick}
           >Login</button>
        </div></div>
    </nav>
  )
}

export default Navbar