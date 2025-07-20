import './App.css'
import Card from '../components/Card'
import { useState } from 'react'
function App() {
const [name, setName] = useState("");
  return (
    <>
      <Card name= {name} setName= {setName}/>
      <p>This paragraph is belong from Parent : {name}</p>
    </>
  )
}

export default App
