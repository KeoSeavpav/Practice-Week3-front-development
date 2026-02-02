import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[list , setList] = useState(["Task1"]);
  const[input,setInput] = useState("");
  const addtask =() =>{
    setList([...list,input])
  }
  return (
    <>
      <div>
        <input onChange={(e)=>setInput(e.target.value)} />
        <button onClick={addtask}>Add</button>
         <ul>
         {list.map} 
         </ul>
      </div>
       
    </>
  )
}

export default App
