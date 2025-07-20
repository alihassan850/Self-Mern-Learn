import { useState } from 'react'
import './App.css'
import Logout from '../components/logout';
import Login from '../components/login';

function App() {
 const [isLoggedIn, setLoggedIn] = useState(false);

 if(!isLoggedIn){
  return(
    
    <Login/>
  )
 }
return(
  <div>
    <h1>Welcome to Our Website</h1>

  <div>
    {isLoggedIn && <Logout/>}
  </div>
  </div>
)
}

export default App
