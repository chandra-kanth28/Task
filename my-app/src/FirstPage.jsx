import React from 'react'
import './App.css';

const FirstPage = () => {
  return (
    <div className='firstpage'>
      <div className='content'>
        <h2 className='tags'>Recruit World Consultancy Services</h2>
        <h2 className='tags'>We Are Career Consultant</h2>
        <p className='para'>
          Recruit World Consultancy Services is a trusted recruitment and staffing partner 
          helping businesses find top talent and individuals find meaningful careers. 
          With a focus on quality, speed, and transparency, we connect the right people 
          with the right opportunities across industries.
        </p>
        <button className='button'>More About</button>
      </div>
      <div className='image-container'>
        <img src="images/img3.avif" alt="Recruitment" />
      </div>
    </div>
  )
}

export default FirstPage
