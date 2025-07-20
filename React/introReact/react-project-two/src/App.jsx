import UsedCard from "./component/UsedCard"
import "./App.css"
import Adven from './assets/Adven.jpg'
import Abbas from './assets/Abbas.jpg'
import Kumail from './assets/Kumail.jpg'



function App() {
  

  return (
    <>
      <div className="container">
        <UsedCard  name="Muhammad Ali Hassan" desc="Brother 3" image= {Adven} />
        <UsedCard  name="Muhammad Abbas Hassan" desc="Brother 2" image= {Abbas} />
        <UsedCard  name="Muhammad Kumail Hassan" desc="Brother 1" image= {Kumail} />
      </div>
    </>
  )
}

export default App
