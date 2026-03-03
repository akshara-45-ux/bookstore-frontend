import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../Component/AdminHeader'
import AdminSidebar from '../Component/AdminSidebar'
import { serverURL } from '../../services/ServerURL'
import { updateAdminProfileAPI } from '../../services/allAPIs'
import { toast } from 'react-toastify'
import { AdminUpdateContext } from '../../contextAPI/ContextShare'
// import { AdminUpdateContext } from '../../ContextAPI/ContextShare'

function AdminSettings() {
  const [adminData, setAdmindata] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profileImage: ""
  })
  const [existingProfile, setExistingProfile] = useState("")
  const [preview, setPreview] = useState("")
  const {setAdminEditResponse}=useContext(AdminUpdateContext)
  console.log(adminData, existingProfile);


  const handleUploadImage = (e) => {
    if(e.target.files&&e.target.files[0])
    {
      const file=e.target.files[0]
    setAdmindata({ ...adminData, profileImage:file })
    setPreview(URL.createObjectURL(file))
    }
  }

  const handleReset = () => {
    const admin = JSON.parse(sessionStorage.getItem("existingUser"))
    setAdmindata({ username: admin?.username, password: admin?.password, confirmPassword: admin?.password })
    setExistingProfile(admin?.profileImg)
    setPreview("")
  }


  const handleAdminProfileUpdate = async () => {
      const { username, password, confirmPassword,profileImage } = adminData
      console.log(username, password, confirmPassword,profileImage);
  
      if (!username || !password || !confirmPassword) {
        toast.info("Enter the details completely")
      } else {
        if (password != confirmPassword) {
          toast.warning("password & confirm password must be same ")
        } else {
          const token = sessionStorage.getItem("token")
          // reqHeader
          const reqHeader = {
            "Authorization": `Bearer ${token}`
          }
          if (preview) {
            const reqBody = new FormData()
            for (let key in adminData) {
              reqBody.append(key, adminData[key])
            }
            const result = await updateAdminProfileAPI(reqBody, reqHeader)
            console.log(result);
            if (result.status == 200) {
              toast.success("Profile Updated Successfully")
              sessionStorage.setItem("existingUser", JSON.stringify(result.data))
              setAdminEditResponse(result.data)
              
            } else {
              toast.error("Something Went Wrong!!")
            }
  
          } else {
            const result = await updateAdminProfileAPI({ username, password,profileImage: existingProfile }, reqHeader)
            console.log(result);
            if (result.status == 200) {
              toast.success("Profile Updated Successfully")
              sessionStorage.setItem("existingUser", JSON.stringify(result.data))
              setAdminEditResponse(result.data)
            } else {
              toast.error("Something Went Wrong!!")
            }
          }
        }
      }
  
    }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const data = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdmindata({ username: data?.username, password: data?.password, confirmPassword: data?.password })
      setExistingProfile(data?.profileImg)
    }
  },[])

  return (
    <>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>

        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold mb-10">
            Settings
          </h1>

          <div className="grid md:grid-cols-2 mt-5 gap-10 items-center">
            <div className="text-justify">
              <p className="mb-6">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Maxime tenetur dolorem fugiat ipsa earum blanditiis
                exercitationem corrupti quo cupiditate. Similique
                aspernatur officiis suscipit praesentium laudantium
                quam ducimus quos reiciendis ipsum. Quas voluptatibus,
                dignissimos quis, atque ut reiciendis velit aliquam
                totam quia iste est inventore rem dolorum magni
                architecto voluptatem illum ratione veritatis facilis
                molestiae soluta. Eligendi, veniam!
              </p >
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Maxime tenetur dolorem fugiat ipsa earum blanditiis
              exercitationem corrupti quo cupiditate. Similique
              aspernatur officiis suscipit praesentium laudantium
              quam ducimus quos reiciendis ipsum. Quas voluptatibus,
              dignissimos quis, atque ut reiciendis velit aliquam
              totam quia iste est inventore rem dolorum magni
              architecto voluptatem illum ratione veritatis facilis
              molestiae soluta. Eligendi, veniam!
              <p>

              </p>
            </div>


            <div className="bg-blue-100 p-10 rounded flex justify-center items-center flex-col mt-10 md:mt-0 ">
              <div>
                <label htmlFor="proimg" className='flex justify-center items-center' >
                  <input onChange={(e) => handleUploadImage(e)} type="file" id='proimg' className='hidden' />
                  {existingProfile == "" ?
                    <img style={{ borderRadius: "50%" }} width={"150px"} src={preview ? preview : "../../src/assets/me.jpeg"} alt="" />
                    :
                    <img style={{ borderRadius: "50%" }} width={"150px"} src={preview ? preview : `${serverURL}/uploadImages/${existingProfile}`} alt="" />
                }

                </label>
                <div className='mb-3 w-full'>
                  <label htmlFor="">Username</label>
                  <input value={adminData?.username} onChange={(e) => setAdmindata({ ...adminData, username: e.target.value })} type="text" placeholder='Enter Username' className='p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600' />
                </div>
                <div className='mb-3 w-full'>
                  <label htmlFor="">Password</label>
                  <input value={adminData?.password} onChange={(e) => setAdmindata({ ...adminData, password: e.target.value })} type="text" placeholder='Enter Password' className='p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600' />
                </div>
                <div className='mb-3 w-full'>
                  <label htmlFor="">Confirm Password</label>
                  <input value={adminData?.confirmPassword} onChange={(e) => setAdmindata({ ...adminData, confirmPassword: e.target.value })} type="text" placeholder='Enter Confirm Password' className='p-2 bg-white border border-gray-200 text-black w-full rounded placeholder-gray-600' />
                </div>
                <div className='my-3 w-full flex justify-evenly'>
                  <button onClick={handleReset} type='button' className='bg-orange-600 text-white px-4 py-2 rounded'>Reset</button>
                  <button onClick={handleAdminProfileUpdate} type='button' className='bg-green-600 text-white px-4 py-2 rounded'>Update</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSettings
