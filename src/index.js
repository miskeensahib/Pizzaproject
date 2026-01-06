import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import "bootstrap-icons/font/bootstrap-icons.css";      //For Bootstrap icons
// import "./css/main.min.css";                                             //For Bootstrap css

import AppBar from './components/AppBar';
import Banner from './components/Banner';
import Menu from './components/Menu';
import PickOfTheWeek from './components/PickOfTheWeek';
import Comments from './components/Comments';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <AppBar />
    <Banner />
    <Menu />
    <PickOfTheWeek />
    <Comments />
    <div className='text-center my-3 text-danger small'>Copyright 2022-2023</div>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
