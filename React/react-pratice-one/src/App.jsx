import { createBrowserRouter, RouterProvider,} from "react-router-dom";
import Home from "../components/Home";
import About from "../components/About";
import Dashboard from "../components/Dashboard";
import Login from "../components/Login";
import Navbar from "../components/Navbar";
import './App.css'
function App() {
 const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
        <Navbar/>
        <Home/>
      </div>
    },
    {
      path:"/about",
      element:
      <div>
        <Navbar/>
        <About/>
      </div>
    },
    {
      path:"/dashboard",
      element:
      <div>
        <Navbar/>
        <Dashboard/>
      </div>
    },
    {
      path:"/login",
      element:
      <div>
        <Navbar/>
        <Login/>
      </div>
    }
  ]
 )

  return (
    <>
     <RouterProvider router={router} />
    </>
  )
}

export default App
