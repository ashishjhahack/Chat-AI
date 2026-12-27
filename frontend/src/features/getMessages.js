import api from '../../utils/axios.js'

const getMessages = (conversationId) => api.get(`/conversation/${conversationId}/messages`)

export default getMessages
