
import { BrowserRouter as  Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Components/Navbar'
import { HomePage } from './Components/HomePage'
import { AboutUs } from './Components/AboutPage'
import AddProducts from './Components/AddProduct'
import { Footer } from './Components/Footer'
import ProductMenu from './Components/productMenu'
// import { useEffect, useState } from 'react'
// import {jwtDecode} from 'jwt-decode';
import Login from './Components/Login'
import Profile from './Components/Profile'
import Cart from './Components/Cart'
import PlaceOrder from './Components/placeOrder'
import Orders from './Components/Order'
import CheckoutCart from './Components/CheckoutCart'
import AdminOrderList from './Components/AdminsOrderList'

function App() {

  
  return (
    <>
    <Router>
       <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className='flex-fill'>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/aboutPage' element={<AboutUs />} />
            <Route path='/addProduct' element={<AddProducts />} /> 
            <Route path='/login' element={<Login />} />
            <Route path='/profile' element={< Profile />} />
            <Route path='/productMenuPage' element={<ProductMenu /> } />
            <Route path='/addToCart' element={<Cart />} />
            <Route path='/checkoutCart' element={<CheckoutCart />} />
            <Route path='/placeOrder' element={<PlaceOrder />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/adminOrderList' element = {<AdminOrderList />} />
          </Routes>
        </main>
        <Footer />
       </div>
    
    </Router>
     </>
  )
}

export default App
