import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';


function App() {
const [count , setCount] = useState(0);
const [submit , setSubmit] = useState(2);

// Render on all count
// useEffect(() => {
//  alert("I am render on any count");
// }, [count])


// Render on only first count
// useEffect(() => {
//  alert("I am render on only first count");
// }, [])

// Using clearup function 
useEffect(() => {
  alert("Count is Update")

  return () => {
    alert("Count is unmouted from the Use Interface")
  }
}, [count, submit])




function handleClick(){
  setCount(count+1);
}

function handleSubmit(){
  setSubmit(submit+2);  
}

  return (
    <>
  <button onClick={handleClick}>
    Click me
  </button>
  <p>Count is {count}</p>

  <button onClick={handleSubmit}>
    Submit
  </button>
  <p>form No is {submit}</p>
    </>
  )
}

export default App
