import React from 'react';

const Form = () => {
  return (
    <div className="flex justify-center items-start py-19 bg-gray-100 mt-38">
      
      <div className="w-full max-w-xl bg-white p-8 md:p-10 rounded-xl shadow-2xl">
        
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
            Start Your Journey
        </h2>

        <form className="space-y-6">
          
      
          <div>
            <label htmlFor="fullName" className="sr-only">Full Name</label>
            <input
              type="text"
              id="fullName"
              placeholder="Full Name*"
              required
              className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 text-gray-800 placeholder-gray-600 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition duration-200"
            />
          </div>

         
          <div className="flex space-x-4"> 
            
            <div className="w-1/2">
              <label htmlFor="emailAddress" className="sr-only">Email Address</label>
              <input
                type="email"
                id="emailAddress"
                placeholder="Email Address*"
                required
                className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 text-gray-800 placeholder-gray-600 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition duration-200"
              />
            </div>

            <div className="w-1/2">
              <label htmlFor="mobileNumber" className="sr-only">Mobile Number</label>
              <input
                type="tel"
                id="mobileNumber"
                placeholder="Mobile Number*"
                required
                className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 text-gray-800 placeholder-gray-600 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition duration-200"
              />
            </div>
          </div>

        
          <div>
            <label htmlFor="nearestOffice" className="sr-only">Select Nearest Office</label>
            <select
              id="nearestOffice"
              required
              defaultValue=""
              className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition duration-200 appearance-none cursor-pointer"
            >
              <option value="" disabled hidden>Select Nearest Office*</option>
              <option value="butwal">Butwal Office</option>
              <option value="kathmandu">Kathmandu Office</option>
            </select>
          </div>

          
          <div>
            <label htmlFor="studyDestination" className="sr-only">Select Preferred Study Destination</label>
            <select
              id="studyDestination"
              required
              defaultValue=""
              className="w-full px-4 py-3 rounded-lg border-none bg-gray-200 text-gray-800 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition duration-200 appearance-none cursor-pointer"
            >
              <option value="" disabled hidden>Select Preferred Study Destination*</option>
              <option value="usa">USA</option>
              <option value="canada">Canada</option>
              <option value="uk">UK</option>
              <option value="australia">Australia</option>
            </select>
          </div>

          <div className="flex items-start pt-2">
            <input
              id="receiveInfo"
              name="receiveInfo"
              type="checkbox"
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mt-1 cursor-pointer"
            />
            <label htmlFor="receiveInfo" className="ml-3 text-base text-gray-800 font-semibold leading-tight">
              Yes, I would like to receive information on study abroad news and events from EdConnect.
            </label>
          </div>

          
          <button
            type="submit"
            className="w-full py-3 mt-8 bg-green-700 text-white font-semibold text-lg rounded-lg shadow-lg hover:bg-gray-700 transition duration-300 focus:outline-none focus:ring-4 focus:ring-red-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;