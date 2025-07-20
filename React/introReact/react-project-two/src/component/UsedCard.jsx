import React from 'react'
import Adven from '../assets/Adven.jpg'
import "./UsedCard.css"

function UsedCard(props) {
  return (
    <div className='user-container'>
        <div className="user-content">
            <p id='user-name'>{props.name}</p>
        <img id='user-img' src={props.image} alt="" />
        <p>{props.desc}</p>
        </div>
    </div>
  )
}

export default UsedCard