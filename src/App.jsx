import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import Child from './components/Child'
import Parent from './components/Parent'
import GetData from './components/GetData'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Home/>
     <Parent/>
     <GetData/>
    </>
  )
}

export default App
