import React from 'react'
import { BrowserRouter ,Routes,Route, Form} from 'react-router-dom';
import Home from './Components/pages/Home';
import Navbar from './Components/Navbar';
import Services from './Components/pages/Services';
import Footer from './Components/Footer';
import TestPreparation from './Components/services/TestPreparation';
import About from './Components/pages/About';
import VisaProcess from './Components/services/VisaProcess';

const App = () => {
  return (
    <div>
    < BrowserRouter>
    <Navbar/><div className='bg-gray-50'>
     <Routes>
       <Route path='/' element={<Home/>}></Route>
       <Route path='services' element={<Services/>}/>
         <Route path='about' element={<About/>}/>
       <Route path='services/test-preparation'element={<TestPreparation/>}></Route>
       <Route path='services/visa-process'element={<VisaProcess/>}></Route>
       <Route path='form' element={<Form/>}></Route>

     </Routes></div>
{/* <Footer/> */}
</BrowserRouter>

    </div>
    
  )
}

export default App