import React from 'react'
import Navbardata from './components/Navbardata'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
const App = () => {
  return <>
 <BrowserRouter>
  <Navbardata/>
 <Routes>
  <Route path='/' element={<Home  name="nayan de" location="italy"/>}></Route>
  <Route path='/about' element={<About/>}></Route>
 </Routes>
 
 
 </BrowserRouter>
  </>
}

export default App