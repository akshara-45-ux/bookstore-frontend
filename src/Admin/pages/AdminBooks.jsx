import React, { useEffect, useState } from 'react'
import AdminHeader from '../Component/AdminHeader'
import AdminSidebar from '../Component/AdminSidebar'
import { approveBookAPI, getAllAdminBooksAPI, getAllUsersAPI } from '../../services/allAPIs'
import { serverURL } from '../../services/ServerURL'

function AdminBooks() {
  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const [allUsers,setAllUsers]=useState([])

  const getAllBooks = async () => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getAllAdminBooksAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setAllBooks(result.data)
      }


    } catch (error) {
      console.log(error);

    }
  }
  const getAllUsers = async () => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getAllUsersAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setAllUsers(result.data)
      }


    } catch (error) {
      console.log(error);

    }
  }

  


  // approve book
  const approveBook=async(id)=>{
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result=await approveBookAPI(id,reqHeader)
      console.log(result);
      getAllBooks()
      
    } catch (error) {
      console.log(error);
      
    }
  }

 useEffect(() => {
  const storedToken = sessionStorage.getItem("token")

  if (storedToken) {
    setToken(storedToken)
  }
}, [])

useEffect(() => {
  if (token) {
    getAllBooks()
    getAllUsers()
  }
}, [token])

  return (
    <>
      <AdminHeader />


      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl text-center font-bold'>All Collections</h1>
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => { setUserListStatus(false),setBookListStatus(true) }} className={bookListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>Books</p>
            <p onClick={() => { setUserListStatus(true), setBookListStatus(false) }} className={userListStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'}>User</p>
          </div>
          {/* books */}
          {bookListStatus &&
            <div className='md:grid grid-cols-4 w-full my-5'>
              {allBooks?.length > 0 ?
              allBooks?.map((book,index)=>(
                   <div key={index} className='shadow rounded p-3 mx-4 mt-4'>
                  <img width={"100%"} height={"150px"} src={book.imageURL} alt="" />
                  <div className='flex flex-col justify-center items-center'>
                    <p className='text-blue-700 font-bold text-lg'>{book.title}</p>
                    <p>{book.author}</p>
                    <p className='text-red-700 font-bold'>{book.discountPrice}</p>
                  </div>

                  {book.status=="pending"?
                  <button onClick={()=>approveBook(book?._id)} type='button' className='w-full mt-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition font-semibold'>Approve</button>
                  :
                  book.status=="approved"?
                  <img src="https://e7.pngegg.com/pngimages/302/913/png-clipart-approved-approved-thumbnail.png" style={{ width: "50px", borderRadius: "50%" }} alt="" />
                  :
                  <p className='mt-3 text-center text-white bg-red-400 rounded'>SOLD</p>
                  }
                 
                </div>
              ))
                :
                <p>No Books Added Yet!!!</p>

              }


            </div>
          }


          {/* users */}
          {userListStatus && (
            <div className="md:grid grid-cols-3 gap-6 w-full my-5">

              {allUsers?.length>0?
                allUsers?.map((user,index)=>(

                  <div key={index} className="shadow rounded-lg p-4 flex items-center gap-4">
                <img
                  className="w-16 h-16 rounded-full object-cover"
                  src={user?.profileImg ===""? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKfj6RsyRZqO4nnWkPFrYMmgrzDmyG31pFQ&s":`${serverURL}/uploadImages/${user?.profileImg}`}
                  alt="user"
                />
                <div>
                  <p className="text-red-600 text-sm font-semibold">
                    ID : {user._id}
                  </p>
                  <p className="text-blue-700 font-bold text-lg">
                   {user.username}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {user.email}
                  </p>
                </div>
              </div>
                ))
                :
                 <p>No Users!!!</p>
              }
             

              

            </div>
          )}

        </div>

      </div>
    </>
  )
}

export default AdminBooks