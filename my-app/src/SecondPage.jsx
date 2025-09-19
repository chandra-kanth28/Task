import React from 'react'
import './App.css';

const SecondPage = () => {
  return (
    <div>
        <div className='cont'>
      <h2>Our Services</h2>
      <h3>Explore our range of professional services crafted to empower your workforce and drive business success.</h3>
      </div>
      <div className="services">
  
  <div className="service-box">
    <img src="images/img4.jpg" alt="Staffing Services" />
    <h2>Staffing Services</h2>
    <p>
      Premium quality staffing solutions, carefully handpicked to meet your exact requirements. 
      Known for its efficiency and reliability in workforce management.
    </p>
    <button>SEND ENQUIRY</button>
  </div>

 
  <div className="service-box">
    <img src="images/img5.jpg" alt="Recruitment Services" />
    <h2>Recruitment Services</h2>
    <p>
      High-grade recruitment services sourced from the best talent pools. 
      Features a robust track and quality monitoring system to ensure optimal placement success.
    </p>
    <button>SEND ENQUIRY</button>
  </div>

 
  <div className="service-box">
    <img src="images/img6.jpg" alt="Leadership Hiring" />
    <h2>Leadership Hiring</h2>
    <p>
      Premium leadership talent from top-tier companies. 
      Known for exceptional quality and high success rate. 
      A powerful solution for executive positions.
    </p>
    <button>SEND ENQUIRY</button>
  </div>

<div className="service-box">
    <img src="images/img7.jpg" alt="" />
    <h2>IT Recruitment</h2>
    <p>
    One of the specialized tech talent solutions.
    Prized for its intense rigor and diverse tech stack.
    Adds a powerful dimension to your technology team.
    </p>
    <button>SEND ENQUIRY</button>
  </div>
  <div className="service-box">
    <img src="images/img8.jpg" alt="" />
    <h2>HR Consulting</h2>
    <p>
    Fresh and crisp HR solutions with vibrant ideas.
    Perfect for scaling and building organizations.
    Also natural fit for startups and growing companies.
    </p>
    <button>SEND ENQUIRY</button>
  </div>
  <div className="service-box">
    <img src="images/img9.jpg" alt="" />
    <h2>Payroll Services</h2>
    <p>
    Premium quality payroll services from Indian firms.
    Known for balanced cost and risk factor. 
    Essential for modern business operations.
    </p>
    <button>SEND ENQUIRY</button>
  </div>
  </div>
  <div className='viewbtn'>
  <button>View All Services</button>
  </div>
    </div>
  )
}

export default SecondPage
