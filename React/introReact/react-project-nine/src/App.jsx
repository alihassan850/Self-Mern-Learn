import { createContext } from 'react'
import './App.css'
import ChildA from '../component/ChildA';
import { useState } from 'react';

//Step 1: Create a UseContext
// const UserContext = createContext();
const themeContext = createContext();


//Step 2: Wrap all the childern into the provide and pass the value
function App() {
// const [user , setUser] = useState( {name:"Muhammad Ali Hassan"} );
const [theme , setTheme] = useState('light');

  return (
    <>
  <themeContext.Provider value={{theme , setTheme}}>
    <div id="container" style={{background: theme === 'light'? "Beige":"Black"}}>
      <ChildA/>
    </div>
  </themeContext.Provider>





   {/* <UserContext.Provider value={user}>
     <ChildA/>
   </UserContext.Provider> */}
    </>
    
  )
}

export default App
// export { UserContext };
export { themeContext }