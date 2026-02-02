import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className='App'>
      {/*Add your Title and Input element here */}
      <h1>My Task list</h1>
      <input type="text" placeholder='Enter a task...' />
       <button>Add task</button>
     </div>
    </>
  )
}

export default App
