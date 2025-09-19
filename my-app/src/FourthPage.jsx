import React from 'react'
import './App.css';

const FourthPage = () => {
  return (
    <div className='fourth'>
      <h1>Let's Reach With Us</h1>
      <div className='form-container'>
      <form>
        <label>Your Name :</label>
        <input type="text" placeholder="Enter your name" required />

        <label>Your Email Address :</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Your Company :</label>
        <input type="text" placeholder="Enter your company" />

        <label>Mobile No :</label>
        <input type="tel" placeholder="Enter your mobile number" required />

        <label>How can we help you?</label>
        <textarea placeholder="Write your message here..." rows="4" required></textarea>

      </form>
      </div>
      <div className='btn'>
      <button>Send Message</button>
      </div>
    </div>
  )
}

export default FourthPage
