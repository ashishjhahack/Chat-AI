import api from '../../utils/axios.js'

const verifyPayment = (data = {}) => api.post('/payment/verify', data)

export default verifyPayment
