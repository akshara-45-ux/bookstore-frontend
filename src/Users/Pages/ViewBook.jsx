import React, { useEffect, useState } from 'react'
import Header from '../../Common/Components/Header'
import { FaRegEye } from "react-icons/fa";
import { IoIosCloseCircle } from "react-icons/io";
import { FaCameraRetro } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom';
import { makePaymentAPI, viewBookAPI } from '../../services/allAPIs';
import { serverURL } from '../../services/ServerURL';
import { loadStripe } from '@stripe/stripe-js';

function ViewBook() {
  const [modalStatus, setModalStatus] = useState(false)
  const [bookData, setBookData] = useState({})
  const { id } = useParams()
  console.log(id);

  const getBookDetails = async () => {
    const token = sessionStorage.getItem("token")
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await viewBookAPI(id, reqHeader)
      console.log(result);
      if (result.status == 200) {
        setBookData(result.data)
      }


    } catch (error) {
      console.log(error);

    }
  }
  console.log(bookData);
  ////////////////payemnet
  const handlePayment = async () => {
    console.log(`inside payment function`)
    const stripe = await loadStripe('pk_test_51T5fuI0Rz687Ars3kdLFD9veGIa42FP9MPri2ffqShDLGDEHJAI1CINDcMbNILyqIEK4bTBoXKeJ0dfPv2M32Oc000EqoFNnfi');
    console.log(stripe)

    const token = sessionStorage.getItem("token")
    if (token) {
      // reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      try {
        const result = await makePaymentAPI(bookData, reqHeader)
        console.log(result);
        if(result.status==200){
          window.location.href=result.data.checkoutSessionURL;
        }
      } catch (error) {
        console.log(error)
      }
    }


  }



     useEffect(() => {
    getBookDetails()
  },[id])








  return (
    <>
      <Header />
      {/*  */}
      <div className='md:m-10 m-5'>
        <div className='border p-5 shadow border-gray-200'>
          <div className='md:grid grid-cols-4 gap-x-10'>
            <div>
              <img src={bookData?.imageURL}
                alt="" />
            </div>
            <div className='col-span-3'>
              <div className='flex justify-between mt-5 md:mt-0'>
                <h1>{bookData?.title}</h1>
                <FaRegEye onClick={() => setModalStatus(true)} className='text-2xl' />
              </div>
              <p>{bookData?.author}</p>
              <div className='md:grid grid-cols-3 gap-5 my-10'>
                <p>Publisher:{bookData?.publisher}</p>
                <p>Language:{bookData?.language}</p>
                <p>No:Of Pages:{bookData?.noOfPages}</p>
                <p>Seller Mail:{bookData?.userMail}</p>
                <p>Real Price:{bookData?.price}</p>
                <p>Discount Price:{bookData?.discountPrice}</p>
                <p>ISBN Number:{bookData?.isbn}</p>
                <p>Category:{bookData?.category}</p>
              </div>
              <div className='md:my-10 my-4'>
                <p>{bookData?.abstract}</p>
              </div>
              <div className='flex justify-end gap-3'>
                <Link to={"/books"} className='bg-blue-900 text-white p-2 rounded-start'>Back</Link>
                <button onClick={handlePayment} type='button' className='bg-green-900 text-white p-2 rounded-start'>BUY</button>
              </div>
            </div>
          </div>
        </div>

      </div>
      {/* modal */}
      {modalStatus && (
        <div className='relative z-10 overflow-y-auto'>
          <div className='bg-gray-500/75 fixed inset-0'>
            <div className='flex justify-center items-center min-h-screen scroll-auto'>
              <div className='bg-white rounded-2xl md:w-250 w-100'>
                <div className='bg-black text-white flex justify-between items-center p-3'>
                  <h3>Book Name</h3>
                  <IoIosCloseCircle onClick={() => setModalStatus(false)} className='text-2xl' />
                </div>
                <div className='p-5 flex'>
                  <FaCameraRetro className='mt-1 me-3' /><p>Camera Click of the book in the hand of seller.</p>
                </div>
                <div className='md:flex flex-wrap my-4 overflow-y-auto gap-5 p-5 justify-center items-center'>
                  {bookData?.uploadImages?.length > 0 ?
                    bookData?.uploadImages?.map((img, index) => (
                      <img key={index} width={"250px"} height={"250px"} src={`${serverURL}/uploadImages/${img}`} alt="" />
                    ))
                    :
                    <p>No Images Uploaded!</p>

                  }

                </div>
              </div>
            </div>
          </div>
        </div>

      )}


    </>
  )
}

export default ViewBook