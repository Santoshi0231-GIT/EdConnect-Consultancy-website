import React from 'react'



const destinations=[
    {
        image:'/Images/stanford.avif',
        title:'United States of America(USA) ',
        descriptions:"Home to the largest number of top-ranked universities globally (Ivy League, MIT, Stanford, etc.). Offers unparalleled course selection and research opportunities."
    },
    {
        image:'/Images/canada.avif',
        title:'Canada',
        descriptions:"Renowned for its welcoming, multicultural environment, safety, and excellent public education system. Strong appeal due to clear pathways to Permanent Residency via Post-Graduation Work Permits (PGWP)."
    },
    {
        image:'/Images/unitedKingdom.avif',
        title:"United Kingdom",
        descriptions:"Home to historic institutions like Oxford and Cambridge. Offers shorter one-year Master's degrees (highly attractive) and a two-year Graduate Route visa for work experience."
    },
    {
        image:'/Images/australia.avif',
        title:"Australia",
        descriptions:"Combines top-tier research universities with a high quality of life and great weather. Has streamlined student visa applications and competitive post-study work rights, especially in regional areas."
    }
]
const PopularDestinations = () => {
  return (<>

    <div className='py-2 bg-gray-200 flex-row cursor-pointer'>
        <div className='max-w-7xl mx-auto px-3'>
            <h2 className='text-3xl flex justify-center font-bold m-2'>Popular Destinations</h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 m-0'>
                {
                    destinations.map((country,index)=>(
                        <div key={index} className='bg-white rounded-lg shadow object-cover transform transition duration-300
                          hover:scale-105'>
                    <div className='relative h-40 transition duration-300'>
                            <img src={country.image} alt="" className=' relative w-full h-full object-cover rounded-2xl' />
                            <div className='p-4 '>
                                
                                <h4 className='font-bold mb-1'>{country.title}</h4>
                               
                                <p className='text-gray-700 text-shadow-sm'>{country.descriptions}</p>
                            </div>
                            <h1></h1>
                      </div></div>
                    ))
                }
            </div>

        </div>
    </div>
    </>
  )
}

export default PopularDestinations