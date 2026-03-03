import React, { useContext, useEffect, useState } from 'react'
import { IoSettings } from 'react-icons/io5'
import { MdSpaceDashboard } from 'react-icons/md'
import { RiBookShelfLine, RiGraduationCapFill } from 'react-icons/ri'
import { Link } from 'react-router-dom'
// import{AdminUpdateContext} from'../../ContextAPI/ContextShare';
import { serverURL } from '../../services/ServerURL'
import { AdminUpdateContext } from '../../contextAPI/ContextShare'
function AdminSidebar() {

    const [profileImage, setProfileImage] = useState("")
    const [username, setUsername] = useState("")

    const{adminEditResponse}=useContext(AdminUpdateContext)
    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            const data = JSON.parse(sessionStorage.getItem("existingUser"))
            setProfileImage(data?.profileImg)
            setUsername(data?.username)
        }
    }, [adminEditResponse])



    return (
        <>
            <div className='bg-blue-100 md:min-h-screen h-fit md:flex text-center flex-col py-10'>
                <div className='flex justify-center' >
                    <img width={"150px"} height={"150px"} style={{ borderRadius: "50%" }} src={profileImage == "" ? "https://www.pngall.com/wp-content/uploads/5/Profile-PNG-Free-Image.png" : `${serverURL}/uploadImages/${profileImage}`} alt="" />
                </div>
                <h1 className='mt-3'>{username}</h1>
                <div className='md:text-left mx-auto mt-5'>
                    <div className='mt-5'>


                        <Link to={"/admin-Dashboard"} className="flex"><MdSpaceDashboard className='mt-1 me-1' />Dashboard</Link>
                    </div>
                    <div className='mt-5'>


                        <Link to={"/admin-books"} className="flex"><RiBookShelfLine className='mt-1 me-1' />Books</Link>
                    </div>
                    <div className='mt-5'>


                        <Link to={"/admin-careers"} className="flex"><RiGraduationCapFill className='mt-1 me-1' />Careers</Link>
                    </div>
                    <div className='mt-5'>


                        <Link to={"/admin-settings"} className="flex"><IoSettings className='mt-1 me-1' />Settings</Link>
                    </div>

                </div>

            </div>

        </>
    )
}

export default AdminSidebar