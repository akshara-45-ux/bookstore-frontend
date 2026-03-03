import React from 'react'
import Header from '../../Common/Components/Header'
import Footer from '../../Common/Components/Footer'
import { Link } from 'react-router-dom'

function PaymentSuccess() {
  return (
    <>
    <Header/>
<div className='grid grid-cols-2 py-20 px-40 justify-center items-center'>
<div>
    <h1 className='text-6xl text-blue-700'>Congratulation!!!!!!!!</h1>
    <p className='mt-5 mb-10'>Thankyou for shopping with bookstore.hope you have a good  time with us</p>
    <Link className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'to={"/all-books"}>Explore mOre books</Link>
</div>

</div>
<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB--nc15GG30t7qFPJLyDdfmo8TMwS5utxQw&s"className='w-3/4 ms-30'alt=""/>


    <Footer/>
    </>
  )
}

export default PaymentSuccess