import conversationReducer, { initialConversationState } from './conversationSlice.js'
import messageReducer, { initialMessageState } from './messageSlice.js'
import userReducer, { initialUserState } from './userSlice.js'

export const initialState = {
  conversations: initialConversationState,
  messages: initialMessageState,
  user: initialUserState,
}

export const rootReducer = (state = initialState, action = {}) => ({
  conversations: conversationReducer(state.conversations, action),
  messages: messageReducer(state.messages, action),
  user: userReducer(state.user, action),
})

export default rootReducer
