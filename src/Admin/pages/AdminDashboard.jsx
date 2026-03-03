import React, { useEffect, useState } from 'react'
import AdminHeader from '../Component/AdminHeader'
import AdminSidebar from '../Component/AdminSidebar'
import { RiBookShelfLine } from "react-icons/ri";
import { FiUsers } from "react-icons/fi";
import { IoDocumentText } from "react-icons/io5";
import { getAllBookAPI, getAllUsersAPI } from '../../services/allAPIs';




function AdminDashboard() {
const [totalBooks,setTotalBooks]=useState(0)
const [totalUsers,setTotalUsers]=useState(0)
const [token,setToken]=useState("")



const getData=async()=>{
  // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result=await getAllBookAPI("",reqHeader)
      console.log(result)
      setTotalBooks(result?.data?.length)
      const result2=await getAllUsersAPI(reqHeader)
      console.log( result2);
      setTotalUsers(result2?.data?.length)  
    } catch (error) {
      console.log(error);
      
    }

}

useEffect(()=>{
  if(sessionStorage.getItem("token")){
    setToken(sessionStorage.getItem("token"))
  }
  if(token){
    getData()
  }
},[token])


  // const getTotalBooks=async()=>{
  //   const reqHeader = {
  //         "Authorization": `Bearer ${token}`
  //       }
  //       try {
  //         const result = await getAllAdminBooksAPI(reqHeader)
  //         console.log(result);
  //         if (result.status == 200) {
  //           setTotalBooks(result.data.length)
  //         }
    
    
  //       } catch (error) {
  //         console.log(error);
    
  //       }

  // }
  // const getTotalUsers=async()=>{
  //   const reqHeader = {
  //         "Authorization": `Bearer ${token}`
  //       }
  //       try {
  //         const result = await getAllAdminBooksAPI(reqHeader)
  //         console.log(result);
  //         if (result.status == 200) {
  //           setTotalUsers(result.data.length)
  //         }
    
    
  //       } catch (error) {
  //         console.log(error);
    
  //       }

  // }



  return (
    <>
    <AdminHeader/>
    
    
    <div className='md:grid grid-cols-5 gap-2'>
     <div className='col-span-1'>
       <AdminSidebar/>
       </div>
       <div className='col-span-4 p-10'>
       <div className='md:grid grid-cols-3'>
        <div className='md:px-5 my-5 md:my-0'>
          <div className='bg-blue-900 p-4 flex items-center text-2xl rounded text-white'>
            <RiBookShelfLine />
            <div className='flex ms-2'>
              <h3>Total Books: </h3>
              <span className='ms-3'>{totalBooks}</span>
            </div>
          </div>
        </div>
        <div className='md:px-5 my-5 md:my-0'>
          <div className='bg-green-900 p-4 flex items-center text-2xl rounded text-white'>
            <FiUsers  />
            <div className='flex ms-2'>
              <h3>Total Users: </h3>
              <span className='ms-3'>{totalUsers}</span>
            </div>
          </div>
        </div>
        <div className='md:px-5 my-5 md:my-0'>
          <div className='bg-yellow-900 p-4 flex items-center text-2xl rounded text-white'>
            <IoDocumentText  />
            <div className='flex ms-2'>
              <h3>Job Application: </h3>
              <span className='ms-3'>50</span>
            </div>
          </div>
        </div>
       </div>
       </div>
    
    </div>
    
    </>
  )
}

export default AdminDashboard