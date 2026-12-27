import api from '../../utils/axios.js'

const createOrder = (data = {}) => api.post('/payment/order', data)

export default createOrder
