import React from 'react';
import './Main.css';
import logo from '../../images/gemini-logo.png';
import { useState } from "react";

const Main = () => {

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={logo} alt="" />
      </div>
      <div className="main-container">
        <div className="greet">
          <p><span>Hello, Santok</span></p>
          <p>What is in your mind, Haa?<i className="fa-regular fa-face-laugh-wink"></i></p>

        </div>
        <div className="cards">
          <div className="card">
            <p>Suggest beautiful places to see on an upcoming road trip</p>
            <i className="fa-regular fa-compass icon"></i>
          </div>
          <div className="card">
            <p>Briefly summarize this concept:urban planning</p>
            <i className="fa-regular fa-lightbulb icon"></i>
          </div>
          <div className="card">
            <p>Brainstorm team bonding activities htmlFor our work retreat</p>
            <i className="fa-regular fa-message icon"></i>
          </div>
          <div className="card">
            <p>Improve the readability of the following code</p>
            <i className="fa-solid fa-code icon"></i>
          </div>
        </div>
        <div className="searchbar-content">
          <div className="search-bar">
            <input type="text" placeholder='Enter a prompt here...' />
            <input type="file" id="fileInput"/>
            <label htmlFor="fileInput" className="icon-button">
              <i className="fa-regular fa-image icon"></i>
            </label>

            <i className="fa-regular fa-headphones icon"></i>

            <i className="fa-solid fa-arrow-up icon"></i>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Main
