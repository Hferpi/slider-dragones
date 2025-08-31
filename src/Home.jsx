import { useState } from 'react'


function Home() {


  return (
    <div className="banner">
      <div className="slider" style={{"--quantity": "10"}}> 
        <div className="item" style={{"--position": "1"}}>
          <img src="/dragones/dragon_1.jpg" alt="dragon1" /> </div>
        <div className="item" style={{"--position": "2"}}>
          <img src="/dragones/dragon_2.jpg" alt="dragon2" /> </div>
        <div className="item" style={{"--position": "3"}}>
          <img src="/dragones/dragon_3.jpg" alt="dragon3" /> </div>
        <div className="item" style={{"--position": "4"}}>
          <img src="/dragones/dragon_4.jpg" alt="dragon4" /> </div>
        <div className="item" style={{"--position": "5"}}>
          <img src="/dragones/dragon_5.jpg" alt="dragon5" /> </div>
        <div className="item" style={{"--position": "6"}}>
          <img src="/dragones/dragon_6.jpg" alt="dragon6" /> </div>
        <div className="item" style={{"--position": "7"}}>
          <img src="/dragones/dragon_7.jpg" alt="dragon7" /> </div>
        <div className="item" style={{"--position": "8"}}>
          <img src="/dragones/dragon_8.jpg" alt="dragon8" /> </div>
        <div className="item" style={{"--position": "9"}}>
          <img src="/dragones/dragon_9.jpg" alt="dragon9" /> </div>
        <div className="item" style={{"--position": "10"}}>
          <img src="/dragones/dragon_10.jpg" alt="dragon10" /> </div>
      </div>
      <div className="conten">
        <h1 data-content="CSS ONLY">
          CSS ONLY
        </h1>
        <div className="author">
          <h2>HFERPI</h2>
          <p><b>Web Design</b></p>
        </div>
      <div className="model">
        
      </div>
      </div>
    </div>

  )
}

export default Home
