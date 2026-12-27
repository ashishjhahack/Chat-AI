import api from '../../utils/axios.js'

const sendMessage = (data = {}) => api.post('/message', data)

export default sendMessage
