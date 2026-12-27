export const initialMessageState = { items: [], loading: false }

const messageReducer = (state = initialMessageState, action = {}) => {
  switch (action.type) {
    case 'message/set':
      return { ...state, items: action.payload, loading: false }
    case 'message/loading':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export default messageReducer
