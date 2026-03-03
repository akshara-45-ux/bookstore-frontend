import React, { useState } from 'react'
import AdminHeader from '../Component/AdminHeader'
import AdminSidebar from '../Component/AdminSidebar'

import { MdLocationOn } from 'react-icons/md'
import { FaTrashAlt, FaPlus, FaFileAlt } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'

function AdminCareer() {
  const [jobPostStatus, setJobPostStatus] = useState(true)
  const [viewApplicationStatus, setViewApplicationStatus] = useState(false)
  const [showForm, setShowForm] = useState(false)

  return (
    <>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">
        <div className="col-span-1">
          <AdminSidebar />
        </div>



        <div className="col-span-4 p-10">
          <h1 className="text-3xl text-center font-bold">Career Management</h1>


          <div className="flex justify-center items-center my-8 font-medium text-lg">
            <p onClick={() => { setJobPostStatus(true), setViewApplicationStatus(false) }} className={jobPostStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'} >
              Job Post
            </p>
            <p onClick={() => { setJobPostStatus(false), setViewApplicationStatus(true) }} className={viewApplicationStatus ? 'text-blue-500 p-4 border-gray-200 border-t border-l border-r rounded cursor-pointer' : 'p-4 border-b border-gray-200 cursor-pointer'} >
              View Applicants
            </p>
          </div>


          {jobPostStatus && (
            <>
              <div className="flex justify-between items-center my-6 mx-5">
                <div className="flex gap-3 items-center">
                  <input type="text" placeholder="Search By Title..." className="border px-4 py-2 rounded w-72" />
                  <button className="bg-green-600 text-white px-3 py-2 rounded">  Search  </button>
                </div>

                <button onClick={() => setShowForm(true)} className="bg-blue-600 text-white px-6 py-3 rounded font-semibold flex items-center gap-2" >
                  Add Job <FaPlus />
                </button>
              </div>


              <div className="border rounded-lg shadow p-6 mb-8 relative">
                <h2 className="text-2xl font-bold mb-2">
                  Web Developer
                </h2>

                <p className="flex items-center gap-2 text-gray-600 mb-3">
                  <MdLocationOn className="text-xl" /> Kochi
                </p>

                <p><strong>Job Type:</strong> Full Time</p>
                <p><strong>Salary:</strong> 25000-40000</p>
                <p><strong>Qualification:</strong> Btech</p>
                <p><strong>Experience:</strong> 1-2 years</p>

                <p className="mt-4 text-gray-700">
                  <strong>Description:</strong> Lorem ipsum dolor sit amet
                  consectetur adipisicing elit.
                </p>

                <button className="absolute top-6 right-6 bg-red-600 text-white px-5 py-2 rounded flex items-center gap-2">
                  <FaTrashAlt /> Delete
                </button>
              </div>

              <p className="text-center text-red-600 font-semibold">
                No Job Openings...
              </p>
            </>
          )}


          {viewApplicationStatus && (
            <>
              <div className="overflow-x-auto mt-6">
                <table className="w-full border">
                  <thead className="bg-blue-700 text-white">
                    <tr>
                      <th className="border px-4 py-2">SL.No</th>
                      <th className="border px-4 py-2">Job Title</th>
                      <th className="border px-4 py-2">Name</th>
                      <th className="border px-4 py-2">Qualification</th>
                      <th className="border px-4 py-2">E-Mail</th>
                      <th className="border px-4 py-2">Phone</th>
                      <th className="border px-4 py-2">Cover Letter</th>
                      <th className="border px-4 py-2">Resume</th>
                    </tr>
                  </thead>

                  <tbody>
                    <tr className="text-center">
                      <td className="border px-4 py-2">1</td>
                      <td className="border px-4 py-2">Web Developer</td>
                      <td className="border px-4 py-2">Sreenandana T M</td>
                      <td className="border px-4 py-2">B.Tech</td>
                      <td className="border px-4 py-2">sreenandana@gmail.com</td>
                      <td className="border px-4 py-2">7636828369</td>
                      <td className="border px-4 py-2 text-left">
                        Lorem ipsum dolor sit amet.
                      </td>
                      <td className="border px-4 py-2 text-blue-600 flex justify-center items-center gap-2">
                        <FaFileAlt /> Resume
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-center text-red-600 font-semibold mt-6">
                No Applications Available...
              </p>
            </>
          )}
        </div>
      </div>


      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white w-[90%] md:w-[500px] rounded-lg shadow-lg p-6 relative">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-red-600" >
              <IoClose />
            </button>

            <h2 className="text-xl font-bold mb-4 text-center">
              Add Job Details
            </h2>

            <input className="border p-2 rounded w-full mb-3" placeholder="Job Title" />
            <input className="border p-2 rounded w-full mb-3" placeholder="Location" />
            <input className="border p-2 rounded w-full mb-3" placeholder="Job Type" />
            <input className="border p-2 rounded w-full mb-3" placeholder="Salary" />
            <input className="border p-2 rounded w-full mb-3" placeholder="Qualification" />
            <input className="border p-2 rounded w-full mb-3" placeholder="Experience" />

            <textarea className="border p-2 rounded w-full mb-4" rows="3" placeholder="Job Description" ></textarea>

            <div className="flex justify-center gap-4">
              <button className="bg-green-600 text-white px-6 py-2 rounded">
                Submit
              </button>
              <button onClick={() => setShowForm(false)} className="bg-gray-500 text-white px-6 py-2 rounded"  >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default AdminCareer
