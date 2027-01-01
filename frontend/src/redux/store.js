// Redux store is a centralized state management solution that allows you to manage the state of your application in a predictable way. It provides a single source of truth for the application's state, making it easier to manage and debug. The store is created using the configureStore function from Redux Toolkit, which simplifies the setup process and includes useful defaults for development.
import { configureStore } from '@reduxjs/toolkit'
import userReducer from "./userSlice"
import conversationReducer from "./conversationSlice"
import messageReducer from "./messageSlice"
export const store = configureStore({
  reducer: {
    user:userReducer,
    conversation:conversationReducer,
    message:messageReducer
  },
})