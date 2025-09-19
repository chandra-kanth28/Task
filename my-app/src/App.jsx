import React from 'react'
import './App.css';
import Navbar from './Navbar';
import FirstPage from './FirstPage';
import SecondPage from './SecondPage';
import ThirdPage from './ThirdPage';
import FourthPage from './FourthPage';


const App = () => {
  return (
    <div>
      <div className='first'>
        <img src="images/img1.jpg" alt="" />
      <p>+91 9590019829 </p>
      <p>Employer - recruitworldconsultancy@gmail.com</p>
      <p>Candidates - www.recruitworldconsultancy.com</p>
      </div>
      <Navbar />
      <FirstPage />
      <SecondPage />
      <ThirdPage />
      <FourthPage />
    </div>
  )
}

export default App
