import api from '../../utils/axios.js'

const createConversation = (data = {}) => api.post('/conversation', data)

export default createConversation
