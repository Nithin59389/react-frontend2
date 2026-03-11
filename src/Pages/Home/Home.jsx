import React from 'react';
import './Home.css';
import Navbar from '../../Components/Navbar/Navbar';
import TitleCard from '../../Components/TitleCard/TitleCard';
import Footer from '../../Components/Footer/Footer';

const Home = () => {
  return (
    <div className='Home'>
      <Navbar />
      <div className='hero'>
        <img src="./hero_banner.jpg" alt="hero_banner" className='hero_banner' />
       <div className='hero-caption'>
       <img src="hero_title.png" alt="hero_title" className='hero_title' />
       <p>Discovering his ties to a sceret ancient order, a young man living in modern istanbul embarks on a quest save the city from an immoral enemy. </p>
       <div className='hero-button'>
        <button className='btn'><img src="./play_icon.png" alt="play_icon" className='play_icon'/>play</button>
        <button className='btn-dark'><img src="./info_icon.png" alt="info_icon" className='info_icon'/>More info</button>
       </div>
       <TitleCard />
       </div>
      </div>
      <div className="more-card">
        <TitleCard title={"Blockbuster Movies"} />
        <TitleCard title={"only on Netflix"} />
        <TitleCard title={"UpComing"}/>
        <TitleCard title={"Top pics for you"} />
      </div>
      <Footer />
    </div>
  );
}

export default Home;
