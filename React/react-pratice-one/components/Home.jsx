import React from 'react'
import home from '../src/assets/home.jpg'
import './Home.css'

const Home = () => {
  return (
    <div className='home'>
        <div className="left-container">
            <img src={home} alt="" />
        </div>

        <div className="right-container">
            <h2></h2>
            <p></p>
            <div>
                <button>Login</button>
                <button>Contact us</button>
            </div>
        </div>
    </div>
  )
}

export default Home