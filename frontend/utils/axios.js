import axios from "axios";

// This code creates an instance of the Axios HTTP client with a base URL and credentials configuration. The base URL is set to the value of the VITE_SERVER_URL environment variable, which is defined in the frontend's environment configuration. The withCredentials option is set to true, allowing the client to send cookies and authentication headers with requests. This instance can be used throughout the frontend application to make API requests to the backend server.
const api=axios.create({
    baseURL:import.meta.env.VITE_SERVER_URL,
    withCredentials:true
})

export default api