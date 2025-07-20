import './App.css'
import Card from './components/Card'
import Button from './components/Button'
import { useState } from 'react'
function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count+1);
  }
  return (
    <>
      <Button handleClick= {handleClick} text= "Click me"> 
        <h1>{count}</h1>
      </Button>
    </>
  )
}

export default App
