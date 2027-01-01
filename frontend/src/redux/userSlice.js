import { createSlice } from "@reduxjs/toolkit";
 
// The userSlice is a Redux slice that manages the state related to user data in the application. It defines an initial state with a userData property set to null, indicating that no user data is present initially. The slice includes a reducer function setUserdata, which updates the userData state when dispatched with an action containing new user data. This allows components in the application to access and update user information in a centralized manner through the Redux store.
const userSlice=createSlice({
    name:"user",
    initialState:{
      userData:null,
    },
    reducers:{
        setUserdata:(state,action)=>{
            state.userData=action.payload 
        }
    }
   
})

export const {setUserdata}=userSlice.actions 
export default userSlice.reducer