import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import './Search.jsx'
import { Route, Routes } from 'react-router-dom'
import Search from './Search'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Routes>
              <Route path="/" element={<Search/>} />

     </Routes>
    </>
  )
}

export default App
