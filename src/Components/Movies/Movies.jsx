import React, { useEffect, useState } from 'react';
import './Movies.css';

const Movies = () => {
 const [shows, setShows] = useState([]);

  useEffect(() => {
    fetch("https://api.tvmaze.com/search/shows?q=batman")
      .then((res) => res.json())
      .then((data) => setShows(data));
  }, []);

  return (
    <div>
      {shows.map((item, index) => (
        <div key={index}>
          <h2>{item.show.name}</h2>
          <img src={item.show.image?.medium} alt={item.show.name} />
        </div>
      ))}
    </div>
  );
};

export default Movies;