import React, { useContext, useState } from 'react'
import { CgProfile } from "react-icons/cg";
import { Link, useNavigate } from 'react-router-dom';
import { LuEye } from "react-icons/lu";
import { FaRegEyeSlash } from "react-icons/fa6";
import {  googleLoginAPI, loginAPI, registerAPI } from '../../services/allAPIs';
import { toast } from 'react-toastify';
import { IoConstruct } from 'react-icons/io5';
import { jwtDecode } from "jwt-decode";
import { GoogleLogin } from '@react-oauth/google';
import { userAuthContext } from '../../contextAPI/AuthContext';

function Auth({ register }) {
  const [showPassword, setShowPassword] = useState(false)
  const [userData, setUserData] = useState({ username: "", email: "", password: "" })
  console.log(userData);
const{setAuthorisedUser}=useContext(userAuthContext)
  const navigate = useNavigate()


  const handleReset = () => {
    setUserData({ username: "", email: "", password: "" })
  }

  const handleRegister = async () => {
    const { username, email, password } = userData
    if (!username || !email || !password) {
      toast.info("Enter the Details Completely")
    }
    else {
      try {
        const result = await registerAPI(userData)
        console.log(result);
        if (result.status == 200) {
          navigate("/login")
          handleReset()
          toast.success("Registration Successfull")
        } else if (result.status == 401) {
          toast.warning(result.response.data)
          navigate("/login")
        } else {
          toast.error("something went wrong")
        }

      } catch (error) {
        console.log(error);

      }

    }
  }
  const handleLogin = async () => {
    const { email, password } = userData
    console.log(email, password);
    if (!email || !password) {
      toast.info("Enter the Details Completely")
    } else {
      try {
        const result = await loginAPI(userData)
        console.log(result)
        if (result.status == 200) {
          if (result.data.existingUser.role == "Admin") {
            navigate("/admin-dashboard")
          } else {
            navigate("/")
          }
          handleReset()
          setAuthorisedUser(true);
          toast.success("Login Successfll")
          sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
          sessionStorage.setItem("token", result.data.token)
        } else if (result.status == 401) {
          toast.warning(result.response.data)
        } else {
          toast.error("Something Went Wrong")
        }

      } catch (error) {
        console.log(error)
      }
    }
  }
  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse.credential);
    const details = jwtDecode(credentialResponse?.credential)
    console.log(details);
    try {
      const result = await googleLoginAPI({ username: details?.name, email: details?.email, password: "GooglePassword", profileImg: details?.picture })
      console.log(result)
      if (result.status == 200) {
        toast.success(`Login successfullyyy!!!!!!!!`)
        setAuthorisedUser(true)
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.user))
        sessionStorage.setItem("token", result.data.token)
        if (result.data.user.role == "Admin") {
          navigate("/admin-dashboard")
        } else {
          navigate("/")
        }
      } else {
        toast.error(`something went wrong`)
      }
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <>
      <div className='w-full min-h-screen flex justify-center items-center flex-col bg-[url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxRaLNS0S4MZqW_u1EVdTHpkL0AQTwnriRDg&s")]bg-no-repeat bg-cover bg-center'>
        <div className='p-10'>
          <h1 className='text-3xl font-bold text-center'>Book Store</h1>
          <div style={{ width: "400px" }} className='bg-black text-white p-5 flex flex-col justify-center items-center my-5'>
            <div style={{ width: "100px", height: "100px", borderRadius: "50%" }} className='border mb-5 flex justify-center items-center'>
              <CgProfile className='text-8xl' />
            </div>
            {register ?
              <h1 className='text-2xl'>Register</h1> :
              <h1 className='text-2xl'>Login</h1>
            }


            <form action="" className='my-5 w-full'>
              {register && (<div>
                <label htmlFor="">Username</label>
                <input value={userData.username} onChange={(e) => setUserData({ ...userData, username: e.target.value })} type="text" placeholder='Enter Username' className='bg-white p-2 w-full rounded placeholder-gray-500 my-5 text-black' />
              </div>
              )}
              <div>
                <label htmlFor="">Email</label>
                <input value={userData.email} onChange={(e) => setUserData({ ...userData, email: e.target.value })} type="text" placeholder='Enter Email' className='bg-white p-2 w-full rounded placeholder-gray-500 my-5 text-black' />
              </div>


              <div>
                <label htmlFor="">Password</label>
                <input value={userData.password} onChange={(e) => setUserData({ ...userData, password: e.target.value })} type={showPassword ? "text" : "password"} placeholder='Enter Password' className='bg-white p-2 w-full rounded placeholder-gray-500 my-5 text-black' />
                {showPassword ? <LuEye onClick={() => setShowPassword(!showPassword)} style={{ marginLeft: "270px", marginTop: "-76px" }} className='text-gray-500 cursor-pointer text-2xl' /> :
                  <FaRegEyeSlash onClick={() => setShowPassword(!showPassword)} style={{ marginLeft: "270px", marginTop: "-76px" }} className='text-gray-500 cursor-pointer text-2xl' />
                }


                <div className='mt-5'>
                  <p className='text-xs text-orange-300'>Never share you password with others</p>
                </div>
                <div className='text-center mt-4'>
                  {register ?
                    <button type='button' onClick={handleRegister} className='bg-green-700 p-2 w-full rounded' >Register</button> :
                    <button type='button' onClick={handleLogin} className='bg-green-700 p-2 w-full rounded' >Login</button>
                  }

                </div>
                <div>
                  {/* Google Authentication */}

                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
                <div className='my-5 text-center'>
                  {register ? (
                    <p>Are you already a user?<Link to={"/login"} className='text-orange-300'>Login</Link></p>) : (
                    <p>Are you a new user?<Link to={"/register"} className='text-orange-300'>Register</Link></p>
                  )}
                  <div>
                    <Link to={"/"}><button className='text-black p-1 rounded bg-white'> ← Back To Home</button></Link>
                  </div>


                </div>
              </div>
            </form>
          </div>

        </div>
      </div>
    </>
  )
}

export default Auth