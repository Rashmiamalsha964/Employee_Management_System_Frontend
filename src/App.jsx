import { useState } from 'react'

import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import AddEmployee from './pages/AddEmployee'

import ViewEmployee from './pages/ViewEmployee'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
      <Routes>
        <Route path="/addEmployee" element={<AddEmployee/>}/>
        <Route path="/" element={<ViewEmployee/>}/>
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
