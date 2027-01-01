import { createSlice } from "@reduxjs/toolkit";

// The conversationSlice is a Redux slice that manages the state related to conversations in the application. It defines an initial state with properties for conversations and the selected conversation. The slice includes reducer functions to set conversations, add a new conversation, set the selected conversation, and update the title of a conversation. This allows components in the application to access and update conversation-related information in a centralized manner through the Redux store.
const conversationSlice=createSlice({
    name:"conversation",
    initialState:{
      conversations:[],
      selectedConversation:null
    },
    reducers:{
       setConversations:(state,action)=>{
        state.conversations=action.payload
       },
       addConversation:(state,action)=>{
        state.conversations.unshift(action.payload)
       },
        setSelectedConversation:(state,action)=>{
        state.selectedConversation=action.payload
       },

      setConvTitle:(state,action)=>{
           const {title,conversationId}=action.payload
           state.conversations=state.conversations.map((conv)=>(
            conv._id==conversationId?(
             { ...conv,title}
            ):conv
           )) 

           if(state.selectedConversation?._id==conversationId){
               state.selectedConversation={...state.selectedConversation,title}
           }
      }

    }
   
})

export const {setConversations,addConversation,setSelectedConversation,setConvTitle}=conversationSlice.actions 
export default conversationSlice.reducer