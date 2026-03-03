import React from 'react'

function Footer() {
  return (
    <>
     <footer className="bg-black text-gray-300 mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

       
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">Book Store</h2>
          <p className="text-sm">
            Your one-stop destination for books, knowledge, and learning.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <p className="text-sm">Email: support@bookstore.com</p>
          <p className="text-sm">Phone: +91 98765 43210</p>
          <p className="text-sm">Location: India</p>
        </div>

      </div>


      <div className="border-t border-gray-700 text-center py-4 text-sm">
        © {new Date().getFullYear()} Book Store. All rights reserved.
      </div>
    </footer>
    </>
  )
}

export default Footer