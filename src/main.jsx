import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Product from './pages/Product.jsx'
import NavBar from './component/NavBar.jsx'
import SingleProduct from './pages/SingleProduct.jsx'

createRoot(document.getElementById('root')).render(
  <>
  <BrowserRouter>
  <NavBar />
  <Routes>
    <Route path='/' element={<Home/>}></Route>
    <Route path='/about' element={<About/>}></Route>
    <Route path='/app' element={<App/>}></Route>
    <Route path='/product' element={<Product/>}></Route>
    <Route path='/singleProduct/:id' element={<SingleProduct/>}></Route>
  </Routes>
  </BrowserRouter>
  </>
)
