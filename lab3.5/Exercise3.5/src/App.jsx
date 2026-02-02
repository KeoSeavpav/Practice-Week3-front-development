import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function ToDOItem(){
  return <li>A single Task</li>
}
function App() {
 

  return (
    <>
      <div>
        <h1>My Task List</h1>
        <ul>
          <ToDOItem/>
          <ToDOItem/>
          <ToDOItem/>
          <ToDOItem/>
        </ul>
      </div>
    </>
  )
}

export default App
