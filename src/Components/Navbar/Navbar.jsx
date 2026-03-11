
import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className='Navbar'>
      <div className='Navbar-left'>
        <img src="./logo.png" alt="logo.png" />
        <ul>
          <li>Home</li>
          <li>TV Show</li>
          <li>Movies</li>
          <li>New & popular</li>
          <li>My List</li>
          <li>Browse by language</li>
        </ul>
      </div>
      <div className='Navbar-right'>
  <img src="./search_icon.svg" alt="search_icon" className='icons' />
   
  <p>Children</p>
  <img src="./bell_icon.svg" alt="bell_icon" className='icons'/>
  <div className='Navber-profile'>
    <img src="./profile_img.png" alt="profile_img" className='profile' />
    <img src="./caret_icon.svg" alt="caret_icon" />
      <div className='dropdown'>
     <p>Sign out of Netflix</p>
      </div>
  </div>
      </div>
    </div>
  );
}

export default Navbar;