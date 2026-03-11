import React, { useEffect, useState } from 'react';
import './TitleCard.css';
import cards_data from '../../cards/Cards_data';

const TitleCard = ({title, category}) => {
 
 
 return (
    <div className='TitleCard'>
      <h2>{ title?title:'Popular on Netflix'}</h2>
      <div className='card-list' >
          {cards_data.map((cards,index)=>{
            return <div className='cards' key={index}>
              <img src={cards.image} alt={cards.name} />
              <p>{cards.name}</p>
            </div>
          }
          )}
      </div>
    </div>
  );
}

export default TitleCard;
