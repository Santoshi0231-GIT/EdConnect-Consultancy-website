import React from 'react'
// Ensure all necessary icons are imported here
import { FaFileAlt, FaGraduationCap, FaPlaneDeparture,FaBookOpen } from 'react-icons/fa' 
import { Link } from 'react-router-dom';

const services=[
  {
    title:"University Applicaion",
    description:"Seamless application processing, ensuring all documents meet institutional requirements and deadlines.",
    IconComponent: FaGraduationCap, 
    link:'/services/university-application' 
  },
  {
    title:"Documentation and Visa",
    description:"Professional assistance with compiling and verifying all necessary documentation for visa success.",
    IconComponent: FaFileAlt, 
    link:'/services/visa-process'
  },
  {
    title: "Accommodation & Travel",
    description: "Guidance on booking safe, affordable student accommodation and planning your international travel.",
    IconComponent: FaPlaneDeparture, 
    link: "/services/accommodate-travel"
  },
  {
        title: "Test Preparation",
        description: "Ace your exams (IELTS, TOEFL, GRE, GMAT) with our expert coaching and tailored study plans.",
        IconComponent: FaBookOpen, 
        link: "/services/test-preparation",
    }


];

const Services = () => {
  return (
    <div className="min-h-screen py-16 bg-[url(Images/unnamed.jpg)] ">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        
 
        <div className="text-center mb-12">
          <h1 className="text-2xl font-semibold text-white sm:text-5xl m-4">
            Our <span className="">Global Services</span>
          </h1>
          <p className="mt-4 text-xl text-white">
            Facilitating your journey with comprehensive support, every step of the way.
          </p>
        </div>
        <div>
          <p className='m-4 text-2xl text-white font-semibold '>
            What we aim to provide?
          </p>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-rows-4 gap-8">
          {services.map((service, index) => {
           
            const Icon = service.IconComponent; 
            
            return (
              <Link 
                key={index} 
                to={service.link}
                className="group block"
              >
                
               
                <div className="bg-white p-6 rounded-xl shadow-lg h-full transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl  border-b-4 border-indigo-500/0 group-hover:border-indigo-600">
                  
                 
                  <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                    
                    <Icon className="text-2xl" /> 
                  </div>
                  
              
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-indigo-600">
                    {service.title}
                  </h3>
                  
              
                  <p className="text-gray-600 text-sm">
                    {service.description}
                  </p>

                  <p className="mt-4 text-sm font-medium text-indigo-500 transition-transform duration-300 group-hover:translate-x-1">
                      Explore Details &rarr;
                  </p>
                  
                </div>
              </Link>
            );
          })}
        </div>
        
      </div>
    </div>
  )
}

export default Services