import api from '../../utils/axios.js'

const updateConversation = (conversationId, data = {}) => api.patch(`/conversation/${conversationId}`, data)

export default updateConversation
