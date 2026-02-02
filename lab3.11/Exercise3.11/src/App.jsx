import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[list,setList] = useState(["sleep","eat","sleep"]);
  const deletetask =(index) =>{
  setList(list.filter((_, i) => i !== index));
}
  return (
    <>
   <div>
     <h2>Todo list</h2>
     <ul>
      {list.map((task,index)=>(
        <li key ={index}>
          {task}
           <button onClick={() =>deletetask(index)}>delete</button>
        </li>
      ))}
     </ul>
   </div>
    </>
  )
}

export default App
