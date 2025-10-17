// src/components/Card.js
import React from 'react';
import './Card.css'; // Import styles

const Card = (props) => {
  return (
    <div className="card">
      {props.children}
    </div>
  );
};

export default Card;
