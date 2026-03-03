import commonAPI from "./commonAPI";
import { serverURL } from "./ServerURL";

// api calls

// register api
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/register`, reqBody)
}
// login api
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/login`, reqBody)
}

//  google login api
export const googleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/googlelogin`, reqBody)
}

// add book api
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${serverURL}/add-book`, reqBody, reqHeader)
}

// home book api
export const getHomeBookAPI = async () => {
    return await commonAPI("GET", `${serverURL}/home-books`)
}


// get all books api
export const getAllBookAPI = async (searchKey, reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-books?search=${searchKey}`, {}, reqHeader)
}

// get logged-in users books api
export const getUserBooksAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/user-books`, {}, reqHeader)
}

// remove user added book
export const removeUserAddedAPI = async (id, reqHeader) => {
    return await commonAPI("DELETE", `${serverURL}/remove-book/${id}`, {}, reqHeader)
}

// get purchased Books
export const getPurchasedBooksAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/purchased-books`, {}, reqHeader)
}
// view book
export const viewBookAPI = async (id, reqHeader) => {
    return await commonAPI("GET", `${serverURL}/view-book/${id}`, {}, reqHeader)
}

// user profile update
export const updateUserProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${serverURL}/update-profile`, reqBody, reqHeader)
}





//make-paymnet
export const makePaymentAPI=async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/make-payment`,reqBody,reqHeader)
}


// -----------------Admin-----------------------------//
// get all books-admin 
export const getAllAdminBooksAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/admin-allbooks`, {}, reqHeader)
}

// approve book
export const approveBookAPI = async (id, reqHeader) => {
    return await commonAPI("PUT", `${serverURL}/admin-updatebook/${id}`, {}, reqHeader)
}

// admin profile upadate
export const updateAdminProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${serverURL}/admin-updateprofile`, reqBody, reqHeader)
}
// get all users in admin dashboard
export const getAllUsersAPI = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-users`, {}, reqHeader)
}


