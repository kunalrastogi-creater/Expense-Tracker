import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Login from './components/resgister/Login.jsx'
import Register from './components/resgister/Register.jsx'
import Dashboard from './components/dashboard/Dashboard.jsx'

let rootElement=document.getElementById('root')
createRoot(rootElement).render(
     <BrowserRouter>
     <Routes>
      <Route>
         <Route path='/login' element={<Login/>}></Route>
         <Route path='/register' element={<Register/>} ></Route>
         <Route path='/dashboard' element={<Dashboard/>} ></Route>
      </Route>
     </Routes>
     </BrowserRouter>
)