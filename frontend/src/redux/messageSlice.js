import { createSlice } from "@reduxjs/toolkit";

// The messageSlice is a Redux slice that manages the state related to messages in the application. It defines an initial state with properties for messages, artifacts, and a loading indicator. The slice includes reducer functions to set messages, add a new message, set artifacts, and update the loading state. This allows components in the application to access and update message-related information in a centralized manner through the Redux store.
const messageSlice=createSlice({
    name:"message",
    initialState:{
      messages:[],
      artifacts:[],
      isLoading:false
      
    },
    reducers:{
       setMessages:(state,action)=>{
        state.messages=action.payload
       },
        addMessage:(state,action)=>{
        state.messages.push(action.payload)
       },
       setArtifacts:(state,action)=>{
        state.artifacts=action.payload
       },
       setIsLoading:(state,action)=>{
        state.isLoading=action.payload
       }
      

    }
   
})

export const {setMessages,addMessage,setArtifacts,setIsLoading}=messageSlice.actions 
export default messageSlice.reducer