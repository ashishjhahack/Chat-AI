export const initialConversationState = { items: [], activeId: null }

const conversationReducer = (state = initialConversationState, action = {}) => {
  switch (action.type) {
    case 'conversation/set':
      return { ...state, items: action.payload }
    case 'conversation/activate':
      return { ...state, activeId: action.payload }
    default:
      return state
  }
}

export default conversationReducer
