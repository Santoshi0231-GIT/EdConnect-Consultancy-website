import React from 'react';
import { FaGraduationCap,FaCheckCircle,FaCalendarAlt,FaBookOpen} from 'react-icons/fa';

const TestPreparation = () => {
  return (
    <div className="bg-stone-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

    
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mt-4
          sm:text-5xl">
            Test Preparation Mastery
          </h1>
          <p className="mt-4 text-xl text-gray-600">
            Ace your standardized exams (IELTS, TOEFL, GRE, GMAT) with personalized coaching and proven strategies.
          </p>
        </div>

   
        <div className="bg-indigo-50 p-6 rounded-lg shadow-md mb-10">
          <h2 className="flex items-center text-2xl font-semibold text-indigo-700 mb-4">
            <FaGraduationCap className="mr-3 text-3xl" />
            Your Path to a Top Score
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We understand that a strong exam score is the gateway to your desired university. Our programs are designed by certified instructors to not just teach the content, but master the unique testing formats, timing, and logical reasoning required for success.
          </p>
        </div>

        <h3 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">What Our Program Includes</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
    
          <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300">
            <FaCheckCircle className="text-green-500 text-3xl mb-3" />
            <h4 className="font-bold text-lg mb-1">Personalized Plans</h4>
            <p className="text-sm text-gray-600">Custom study schedules based on your baseline score and target date.</p>
          </div>

     
          <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300">
            <FaCalendarAlt className="text-yellow-500 text-3xl mb-3" />
            <h4 className="font-bold text-lg mb-1">Full-Length Mock Tests</h4>
            <p className="text-sm text-gray-600">Unlimited access to simulated exams with detailed, section-by-section analysis.</p>
          </div>

  
          <div className="p-5 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300">
            <FaBookOpen className="text-red-500 text-3xl mb-3" />
            <h4 className="font-bold text-lg mb-1">Expert Instruction</h4>
            <p className="text-sm text-gray-600">Coaching from instructors with 99th percentile scores and years of experience.</p>
          </div>
        </div>

        
        <div className="mt-12 text-center">
          <a
            href="/contact"
            className="inline-block px-8 py-3 text-lg font-medium text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Your Test Prep Today!
          </a>
        </div>
      </div>
    </div>
  );
};

export default TestPreparation;