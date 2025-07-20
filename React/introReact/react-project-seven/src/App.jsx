import './App.css'

function App() {
 function handleClick() {
  alert("I am Clicked")
 }

 function handleMouseOver() {
  alert("Paragraph ka Uper aya ho...");
 }

 function handleInputChange(e) {
  console.log("Value till now: ", e.target.value);
 }

 function handleSubmit(e) {
  e.preventDefalut();
  alert("Submit kar dun kia ")
 }

 
  return (
    
   <div className='container'>
   <form onSubmit={handleSubmit}>
      <input type="text" onChange={handleInputChange} />
      <button type='submit'>Submit</button>
    </form>

    {/* <span onMouseOver={handleMouseOver}>I am Para</span> */}


     {helloJee ? "Ok ki report hai" : "Seen kharab hain"}
    
    <button onClick={handleClick}>Click me</button>
    
   
   </div>

  )
}

export default App
