
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import './App.css'
import Layout from './Layout/Layout'
import Home from './component/Home'
import Register from './component/Register'
import Login from './component/Login'
import Error from './component/Error'

function App() {
  

  return (
    <>
    <BrowserRouter>
      <Routes>
        
  <Route element={<Layout />}>
    <Route path='/' element={<Home />} />
    <Route path="/error" element={<Error />} />
    <Route path="/Login" element={<Login />} />
    <Route path="/register" element={<Register />} />
  </Route>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
