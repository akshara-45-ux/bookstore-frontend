import React, { createContext, useState } from 'react'

// 1.create context
export const userUpdateContext = createContext("")
export const AdminUpdateContext=createContext("")

function ContextShare({ children }) {
    // 2.create state
    const [userEditResponse, setUserEditResponse] = useState({})
    const [adminEditResponse,setAdminEditResponse]=useState({})
    return (
        <>
        {/* 3.wrap provider to children */}
            <userUpdateContext.Provider value={{ userEditResponse, setUserEditResponse }}>
                 <AdminUpdateContext.Provider value={{adminEditResponse,setAdminEditResponse}}>
                {children}
                 </AdminUpdateContext.Provider>
            </userUpdateContext.Provider>
           
               
           
        </>
    )
}


export default ContextShare