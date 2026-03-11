import React from 'react';
import './Footer.css'

const Footer = () => {
  return (
    <div className='Footer'>
      <div className='Footer-icons'>
      <img src="./facebook_icon.png" alt="facebook_icon" className='facebook_icon' />
      <img src="./instagram_icon.png" alt="instagram_icon" className='instagram_icon'/>
      <img src="./twitter_icon.png" alt="twitter_icon" className='twitter_icon' />
      <img src="./youtube_icon.png" alt="youtube_icon" className='youtube_icon' />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms to us</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie preference</li>
        <li>Corporate Information</li>
        <li>Contact us</li>
      </ul>
      <p className='copyright-text'>© 2006-2026 Netflix, Inc.</p>
    </div>
  );
}

export default Footer;
