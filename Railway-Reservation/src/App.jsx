import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Dashboard from "./pages/Dashboard"
import Bookticket from './pages/Bookticket';
import Mybooking from './pages/Mybooking';
import Login from './pages/Login';
import Profile from './pages/Profile';
function App() {


  return (
    <>
   <BrowserRouter>
   <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/mybook" element={<Mybooking/>}/>
    <Route path="/bookticket" element={<Bookticket/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/profile" element={<Profile/>}/>

    </Routes>
   </BrowserRouter>
    
    </>
  )
}

export default App
