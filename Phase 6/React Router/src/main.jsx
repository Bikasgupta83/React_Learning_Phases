import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Login from './Pages/Login.jsx'
import DashboardLayout from './Pages/Dashboard/DashboardLayout.jsx'
import { Profile } from './Pages/Dashboard/Profile.jsx'
import Setting from './Pages/Dashboard/Setting.jsx'
import ProductsDetails from './Dynamic_Route/ProductsDetails.jsx'
import Products from './Dynamic_Route/Products.jsx'
import ProtectedRoute from './Protect_Route/ProtectedRoute.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/home' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/login' element={<Login />} />

        <Route path='/productdetails/:id' element={<ProductsDetails />} />
        <Route path='/products' element={<Products />} />


        <Route element={
          <ProtectedRoute isAuthenticated={true} />
        }>
          <Route path='/dashboard' element={<DashboardLayout />} >
            <Route path='profile' element={<Profile />} />
            <Route path='settings' element={<Setting />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
