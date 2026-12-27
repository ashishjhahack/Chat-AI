export const initialUserState = { currentUser: null, loading: false }

const userReducer = (state = initialUserState, action = {}) => {
  switch (action.type) {
    case 'user/set':
      return { ...state, currentUser: action.payload, loading: false }
    case 'user/loading':
      return { ...state, loading: action.payload }
    default:
      return state
  }
}

export default userReducer
