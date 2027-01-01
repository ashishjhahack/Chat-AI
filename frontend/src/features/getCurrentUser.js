import api from "../../utils/axios"

// This function is an asynchronous function that retrieves the current user's data from the backend server. It makes a GET request to the "/api/me" endpoint using the Axios instance defined in the utils/axios.js file. If the request is successful, it returns the user data; if there is an error, it logs the error and returns null.
const getCurrentUser=async () => {  
    try {
        const {data}=await api.get("/api/me")
        return data
    } catch (error) {
        console.log(error)
        return null
    }
}

export default getCurrentUser