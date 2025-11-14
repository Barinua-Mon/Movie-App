
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import React from 'react';

/*
import React, { useState } from 'react';
import StarRating from './StarRating';


function Test(){
  const [movieRatig, setMovieRating] = useState(0)
  return(
    <div>
      <StarRating color='blue' maxRating={10} onSetRating = {setMovieRating}/>
      <p>This movie was rated {movieRatig} stars</p>
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <StarRating maxRating = {5} messages = {['Terrible', 'Bad', 'Okay', 'Good', 'Amazing']} />
    <StarRating maxRating = {10} size='24' color='red' className = 'test' defaultRating ={2}/>
    <Test/>
  </React.StrictMode>
);
*/

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);
