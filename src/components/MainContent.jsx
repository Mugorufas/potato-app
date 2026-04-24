import React from 'react';
import './MainContent.css';
import potatoField from '../assets/potato_field_1775060203983.png';

function MainContent() {
  return (
    <div className="main-content-container">
      <div className="image-card">
        <img src={potatoField} alt="Healthy Potato Growth" className="main-image" />
        <div className="card-content">
          <h2>Healthy Potato Growth</h2>
          <p>
            Healthy Potato Growth exrewing soid halzeration, immunity farming, Useroccursisunth Neaeting irlilgatin, st man'levrsy theirlly of a emeption, conving inaction, coolving dia potato puslial Methods.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MainContent;
