import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from "./Common/Pages/Home"
import Auth from "./Common/Pages/Auth"
import Contact from "./Common/Pages/Contact"
import Careers from "./Common/Pages/Careers"
import Books from "./Users/Pages/Books"
import Profile from "./Users/Pages/Profile"
import ViewBooks from "./Users/Pages/ViewBook"
import AdminDashboard from "./Admin/pages/AdminDashboard"
import AdminBooks from "./Admin/pages/AdminBooks"
import AdminCareers from "./Admin/pages/AdminCareer"
import AdminSettings from "./Admin/pages/AdminSettings"
import Pnf from './Common/Pages/Pnf'
import { useContext, useEffect, useState } from 'react'
import PreLoader from './Common/Pages/PreLoader'
import { ToastContainer } from 'react-toastify'
import PaymentSuccess from './Users/Pages/PaymentSuccess'
import PaymentError from './Users/Pages/PaymentError'
import { userAuthContext } from './contextAPI/AuthContext'


function App() {
  const [loading,setLoading]=useState(true)
  const{role}=useContext(userAuthContext)
  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false)
    },5000)
  },[])

  return (
    <>
     <Routes>
      {/* Common */}
      <Route path='/' element={loading?<PreLoader/>:<Home/>}/>
      <Route path='/login' element={<Auth />}/>
      <Route path='/register' element={<Auth register/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/careers' element={<Careers/>}/>

      {/* User */}
      {role=="user"&&
      <>
       <Route path='/books' element={<Books/>}/>
       <Route path='/profile' element={<Profile/>}/>
       <Route path='/view/:id/book' element={<ViewBooks/>}/>
<Route path='/payment-success' element={<PaymentSuccess/>}/>
<Route path='/payment-error' element={<PaymentError/>}/>
</>
      }

      {/* Admin */}
      {role=="Admin"&&
      <>
       <Route path='/admin-dashboard' element={<AdminDashboard/>}/>
       <Route path='/admin-books' element={<AdminBooks/>}/>
       <Route path='/admin-careers' element={<AdminCareers/>}/>
       <Route path='/admin-settings' element={<AdminSettings/>}/>

        <Route path='*' element={<Pnf/>}/>
</>
      }
     </Routes>
     <ToastContainer position="top-center" autoClose={5000} theme="colored"/>
    </>
  )
}

export default App
