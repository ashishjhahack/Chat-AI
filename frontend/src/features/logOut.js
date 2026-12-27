import api from '../../utils/axios.js'

const logOut = () => api.get('/auth/logout')

export default logOut
