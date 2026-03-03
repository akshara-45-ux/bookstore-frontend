import React from 'react'
import Header from '../Components/Header'
import { IoSearchOutline } from 'react-icons/io5'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getHomeBookAPI } from '../../services/allAPIs'

function Home() {

const [books, setBooks] = useState([])

  const getBooks = async () => {
    const result = await getHomeBookAPI()

    if (result.status === 200) {
      setBooks(result.data)
    } else {
      console.log("Failed to fetch books");
    }
  }

  useEffect(() => {
    getBooks()
  }, [])



  return (
    <>
      <Header />
      {/* landing  */}
      <div style={{ height: "500px" }} className='flex flex-col justify-center items-center bg-[url(https://wallpaperaccess.com/full/5765493.jpg)] bg-cover bg-center text-white'>
      <div style={{ height: "500px", backgroundColor:"rgba(0,0,0,0.5"}} className='w-full flex flex-col justify-center items-center' >
      <h1 className='text-5xl font-bold'>Wonderful Gifts</h1>
      <p>Give your family and friends a book</p>
      <div className='mt-9'>
        <input type="text" placeholder='search book' className='bg-white p-2 rounded-3xl placeholder-gray-500 w-100 text-black' />
        <IoSearchOutline className='text-gray-500 ' style={{ marginLeft: "360", marginTop: "-28px" }} />
      </div>

    </div >
 
</div >
{/* new Arrivals */}
{/* <section className='md:px-40 p-5 my-5 flex flex-col ' >
  <h1 className='text-2xl font-bold'>New ARRIVALS</h1>
  <p className=''>Explore our latest collection</p>
  <div className='md:grid grid-cols-4 w-full my-10'>
    <div className='shadow rounded p-3 mx-4'>
      <img width={"100%"} height={"300px"}src="https://m.media-amazon.com/images/I/81tcJ5-6b4L._SL1500_.jpg" alt=""/>
      <div className='flex flex-col justify-center items-center'>
        <p className='text-blue-700 font-bold text-lg'>smarakasilakal</p>
        <p>Punathil Kunjabdulla</p>
        <p className='text-red-700 font-bold'>$899</p>

      </div>
    </div>
  </div>
  <div>
    <Link to={"/books"} className="bg-blue-800 p-3 text-white font-bold">Explore More.......</Link>
  </div>
</section> */}

<section className='md:px-40 p-5 my-5 flex flex-col ' >
  <h1 className='text-2xl font-bold'>New ARRIVALS</h1>
  <p className=''>Explore our latest collection</p>
<div className='md:grid grid-cols-4 w-full my-10 '>

  {books?.length > 0 ? (
    books.map((item) => (
      <div key={item._id} className='shadow rounded p-3 mx-4'>

        <img
          src={item.imageURL}
          alt="book"
          className='w-full h-[300px] object-cover'
        />

        <div className='flex flex-col justify-center items-center'>
          <p className='text-blue-700 font-bold text-lg'>
            {item.title}
          </p>
          <p>{item.author}</p>
          <p className='text-red-700 font-bold'>
            ₹ {item.discountPrice}
          </p>
        </div>

      </div>
    ))
  ) : (
    <p className="text-red-600">No Books Available</p>
  )}

</div>

<div className='justify-center items-center'>
    <Link to={"/books"} className="bg-blue-800 p-3 text-white font-bold">Explore More.......</Link>
  </div>
</section>

{/*  */}
<section>
  <div className='flex flex-col-2'>
    <div className='justify-items-center'>
<h3 className=' font-bold  '>FEARTURED AUTHORS</h3>
<p className=''>  Captivates with every world</p>
<p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aperiam fuga, dicta culpa alias atque adipisci laboriosam modi necessitatibus praesentium reiciendis cumque earum quis maiores illum sunt impedit! Qui, omnis rerum.
Voluptate, perferendis qui obcaecati quis aliquid tempore optio cum officia quas veritatis? Aperiam animi architecto unde ipsam illum ullam eligendi accusantium ipsa hic quisquam, velit nostrum praesentium fugiat itaque odit!
Aliquam eveniet dolor aperiam non, laborum odit optio numquam recusandae animi dignissimos sint consectetur ratione quis quibusdam molestiae laudantium impedit vitae, doloribus ipsum doloremque nobis. Quisquam impedit eaque maiores esse.</p>
 </div>
  <div className=' '>
    <img src="https://wallpaper-house.com/data/out/10/wallpaper2you_428454.jpg" alt=""/>
  </div>
   </div>
</section>
<section>
  <div className=' justify-items-center mt-5'>
    <h4 className='font-bold'>TESTIMONIALS</h4>
    <p className='font-bold'>See What Others Are  Saying</p>
    <div >
   <img
  src="https://th.bing.com/th/id/OIP.ECi_wilvgV999LMeFfeBjQHaE8?w=211&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
  alt="Treesa Joseph"
  className="mx-auto rounded-full w-32 h-32 object-cover"
/>
</div>
    <p>Treesa Joseph</p>
    <p className='font-bold'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Non itaque animi natus dignissimos, libero recusandae, delectus labore laborum alias nesciunt tempore numquam placeat corrupti quas ducimus eaque id veniam officiis?
    Corporis distinctio nostrum vel illo aperiam dicta, earum, error facere esse impedit, eum at iste mollitia eos placeat rerum praesentium iure natus provident deleniti ullam cumque minima. Veniam, minus tenetur?</p>
  
</div>
</section>


    </>
  )
}

export default Home