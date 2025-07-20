import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
    const navigate = useNavigate();
    function handleClick() {
        navigate("/dashboard");
    }
  return (
    <div>
        <h2>About</h2>
        <p>Data is the foundation of all computational processes—structured input that drives logic, learning, and decision-making.</p>
        <button onClick={handleClick}>Move to Dashboard</button>
    </div>
  )
}

export default About