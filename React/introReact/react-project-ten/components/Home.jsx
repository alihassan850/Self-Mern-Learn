import React from 'react'
import { useNavigate } from 'react-router-dom'
const Home = () => {
    const navigate = useNavigate();
    function handleClick() {
        navigate("/about");
    }
  return (
    <div>
        <h2>Home Page</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti numquam nobis voluptas dolores. Nostrum odit beatae eveniet animi est ipsa commodi sed tempore iste? Voluptate nihil esse ullam ipsum velit.</p>
        <button onClick={handleClick}>
        You want to know about us
        </button>
    </div>
    
  )
}

export default Home