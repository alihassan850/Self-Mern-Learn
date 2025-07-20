import React from 'react'
// import { UserContext } from '../src/App'
import { themeContext } from '../src/App'
import { useContext } from 'react'

export const ChildC = () => {
    // const user = useContext(UserContext);
    const {theme , setTheme} = useContext(themeContext);
    function toggleTheme(){
        if(theme === 'light'){
            setTheme('dark');
        }
        else{
            setTheme('light');
        }
    }
    return (
    <div>
        <button onClick={toggleTheme}>
            Change theme
        </button>



      {/* {user.name} */}
    </div>
  )
}
export default ChildC;

