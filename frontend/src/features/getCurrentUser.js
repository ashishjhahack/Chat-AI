import api from '../../utils/axios.js'

const getCurrentUser = () => api.get('/auth/me')

export default getCurrentUser
