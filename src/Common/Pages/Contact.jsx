import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { CiLocationOn } from "react-icons/ci"
import { MdPhone } from "react-icons/md"
import { IoMdMail } from "react-icons/io"

function Contact() {
  return (
    <>
      <Header />

      <div className="bg-white p-6">


        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-3">Contact Us</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have a question, feedback, or just want to say hello? We’re always happy to hear from you.
            Reach out using the details below or send us a message directly!
          </p>
        </div>

       
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

          
          <div className="bg-white shadow rounded p-4 flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <CiLocationOn size={22} />
            </div>
            <p className="text-gray-700">
              123 Main Street, Apt 4B,<br />Kochi, Kerala
            </p>
          </div>

         
          <div className="bg-white shadow rounded p-4 flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-100 text-green-600">
              <MdPhone size={22} />
            </div>
            <p className="text-gray-700 font-medium">
              +91 98765 43210
            </p>
          </div>

      
          <div className="bg-white shadow rounded p-4 flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-100 text-red-600">
              <IoMdMail size={22} />
            </div>
            <p className="text-gray-700 font-medium">
              bookstore@gmail.com
            </p>
          </div>

        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

          <div className="p-6 shadow rounded">
            <h2 className="text-lg font-semibold mb-4">Send a Message</h2>

            <input
              type="text"
              placeholder="Your Name"
              className="w-full mb-3 p-2 border rounded"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full mb-3 p-2 border rounded"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full mb-3 p-2 border rounded"
            ></textarea>

            <button className="w-full bg-blue-600 text-white p-2 rounded">
              Send Message
            </button>
          </div>


          <div className="shadow rounded overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Kochi&output=embed"
              className="w-full h-full min-h-[300px]"
              loading="lazy"
              title="map"
            ></iframe>
          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Contact
