import React from 'react'

const Card = (props) => {
  return (
    <div>
        <input type="text" onChange={(e)=> props.setName(e.target.value)}/>
        <p>This Paragraph is belong from Children : {props.name}</p>
    </div>
  )
}

export default Card