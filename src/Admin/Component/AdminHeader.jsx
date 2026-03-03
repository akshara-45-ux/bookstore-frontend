import React from 'react'

function AdminHeader() {
    return (
        <>
            <div className='flex justify-between items-center p-3 md:px-20'>
                <div className='flex items-center'>
                    <img width={"90px"} height={"90px"} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2qVC7Ei6ik7mHndW8ag7Z4ldIXpnvEXor_A&s" alt="" />
                    <h1 className='text-2xl font-bold md:hidden'>BOOKSTORE</h1>
                </div>
                 <button className='border border-black rounded px-3 py-2 ms-2 hover:bg-black hover:text-white'>Logout</button>
            </div>
        </>
    )
}

export default AdminHeader