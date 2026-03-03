import React, { useState } from "react";
import { FaExternalLinkAlt, FaMapMarkerAlt } from "react-icons/fa";
import { IoIosCloseCircle } from "react-icons/io";

function Careers() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div className="px-6 md:px-20 py-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold mb-3">Careers</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">Join our growing team of passionate developers, designers, and innovators. Explore current openings and take the next step in your career journey with us.</p>
        </div>

        <h2 className="text-2xl font-semibold mb-6">Current Openings</h2>
        <div className="w-full flex justify-center mb-12">
          <div className="flex gap-3">
            <input type="text" placeholder="Search by Job Title" className="border rounded-md px-4 py-2 w-[320px] focus:outline-none" />
            <button className="bg-blue-600 text-white px-6 py-2 rounded-md"> Search </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 border">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-semibold">Frontend Developer</h3>
            <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2" > Apply
              <FaExternalLinkAlt />
            </button>
          </div>

          <hr className="my-4" />
          <div className="flex items-center gap-2 text-gray-600 mb-2">
            <FaMapMarkerAlt />
            <span>Kochi</span>
          </div>

          <div className="space-y-1 text-gray-700">
            <p><b>Job Type:</b> Full Time</p>
            <p><b>Salary:</b> ₹20,000 - ₹30,000 / month</p>
            <p><b>Qualification:</b> BSc CS / BCA</p>
            <p><b>Experience:</b> 1-2 years</p>
          </div>

          <p className="text-gray-600 mt-4">
            We are looking for a skilled frontend developer to join our dynamic team.
            You will work closely with designers and backend developers to deliver
            high-quality, responsive web applications.
          </p>
        </div>
      </div>

      {/* modal */}
      {showModal && (
        <div className="fixed inset-0 z-50">
          <div className="fixed inset-0 bg-gray-500/75" onClick={() => setShowModal(false)} ></div>
          <div className="fixed inset-0 flex items-center justify-center">
            <div className="bg-white rounded-xl w-[90%] md:w-[500px]">
              <div className="bg-black text-white flex justify-between items-center p-4 rounded-t-xl">
                <h3>Job Application</h3>
                <IoIosCloseCircle onClick={() => setShowModal(false)} className="text-2xl cursor-pointer" />
              </div>

              <form className="p-5 space-y-3">
                <input type="text" placeholder="Full Name" className="w-full border p-2 rounded" />
                <input type="email" placeholder="Email" className="w-full border p-2 rounded" />
                <input type="text" placeholder="Phone Number" className="w-full border p-2 rounded" />
                <input type="text" placeholder="Experience" className="w-full border p-2 rounded" />

                <div className="flex justify-end gap-3 pt-3">
                  <button type="reset" className="border px-4 py-1 rounded" > Reset </button>
                  <button type="submit" className="bg-blue-600 text-white px-5 py-1 rounded" >  Submit </button>
                </div>
              </form>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Careers;
