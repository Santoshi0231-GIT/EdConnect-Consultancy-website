import React from 'react'
import PopularDestinations from '../Home/PopularDestinations'
import Form from '../Home/Form'

const Home = () => {
  return (
   < ><div className="h-screen  bg-cover  bg-amber-50 bg-center flex items-center relative  cursor-pointer " style={{backgroundImage:`url(/flight.avif)`}}
       >
      <div
        className='inset-0 absolute   flex flex-col items-center justify-center'
      >
        <h1 className='text-4xl md:text-6xl font-bold text-white' >Explore the world with us</h1>
        <p className='text-2xl text-white mb-8'>Cross your bridge to <span className=' font-semibold scale-90'>Global Education</span></p>
        <button className='border text-white px-6 py-2 rounded-full text-lg cursor-pointer hover:bg-blue-800 transform transition-shadow duration-300 '>Get Started</button>
      </div>
    </div>
    <div>

<h1 className='text-5xl flex justify-center m-4 font-bold grid-rows-2 text-gray-700'> Welcome To EdConnect Consultancy</h1>

      <p className='m-4 text-xl text-gray-700 px-20'>The EdConnect Education Consultancy has a long-standing reputation for being one of the best educational consultancy in Nepal for studying abroad. Our head office is located at New Baneshwor, Kathmandu, including branches at Putalisadak, Bhairahawa, Birtamode, Parsa, Pokhara, Nawalparasi, Nepalgunj, Butwal in Nepal. And we have a support office in Sydney and Sri Lanka.</p>
    </div>
    <div className='mb-10'>

    </div>
    <PopularDestinations/>
   <Form/>
      </>
  )
}

export default Home