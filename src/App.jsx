import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import SignIn from './Pages/SignIn'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     
     <Routes>
       <Route path='/' element={<Home/>} />
       <Route path='/signin' element={<SignIn/>} />
     </Routes>
    </>
  )
}

export default App
