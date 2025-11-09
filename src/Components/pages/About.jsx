import React from 'react'
import { GiBullseye } from 'react-icons/gi'
import { FaEye } from "react-icons/fa";import { IoDiamondSharp } from "react-icons/io5";
const About = () => {
  return (
   
    <div className='mt-16  mx-auto  lg:px-10'>
<div className='flex justify-center text-4xl font-bold mt-6'>
  About Us
</div>
     
        <div className='flex flex-col-reverse md:flex-row items-center gap-30'>
            <div className='flex-1 mt-6 md:mt-0 pl-8'> 
                
              
                <h2 className="text-4xl font-bold text-gray-900 mb-2">
                    EdConnect
                </h2>
                <h3 className="text-4xl font-bold text-indigo-600 mb-6">
                    Educational Consultancy
                </h3>
                
            
                <p className="text-lg text-gray-700 ">
                    We are dedicated to helping students achieve their global education dreams. Our team provides unbiased, professional advice on test preparation, university applications, documentation, and visa processing to ensure your journey is swift and successful.
                    We provide 100% genuine and 100% unbiased information to the students, parents or guardians and to all who seek information from us.
                    
                </p>
            </div>
            
           
            <div className='w-full max-w-lg'> 
                <img 
                    src="Images/About.avif" 
                    alt="EdConnect Office or Study area" 
                    className='w-full h-auto rounded-xl shadow-xl object-cover'
                />
            </div>
            
           
          
        </div>
        <div className='mx-auto px-10'>
              <h1 className='text-4xl font-bold text-gray-900 mb-2'>Missions Visions and Values</h1>
              <p className='text-lg text-gray-700'>Our company offers comprehensive visa application services, including documentation and guidance on all procedures required for pursuing higher education overseas.</p>
            </div>
          
            <div className='flex grid-cols-3 px-10 gap-6'>
                
             <div className='p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300"'><GiBullseye className='text-3xl bg-indigo-100 text-blue-500 transition-colors duration-300'/>
              <h4 className='font-bold text-lg'>Missions</h4>

              <p className='text-gray-700'>The mission of EdConnect is to guide students toward their academic goals through personalized support, while their vision is to be a trusted source for international education guidance that helps students succeed and become global citizens.</p>
             </div >
             <div className='p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300'><FaEye className='text-3xl bg-indigo-100 text-blue-500 transition-colors duration-300 hover:scale-100' />
              <h4 className='font-bold text-lg '>Visions</h4>
              <p className='text-gray-700'>EdConnect's vision is to provide authentic and impartial information. Our goal is to be a trusted and reliable source of education guidance. We strive to empower informed decision making for students, parents, and all those seeking information.</p>
             
             </div>
             <div className='p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300' ><IoDiamondSharp className='text-3xl mb-2 bg-indigo-100 text-blue-500 transition-colors duration-300 hover:bg-indigo-100 hover:scale-105' />
               <h4 className='font-bold text-lg '>Values</h4>
               <p className='text-gray-700'>
EdConnect values integrity, transparency and excellence.It also focuses on client satisfaction and collaboration and also empowers students, partners, and stakeholders to achieve their full potential and build successful futures.

               </p>
             </div>

            </div>
    </div>
  )
}

export default About