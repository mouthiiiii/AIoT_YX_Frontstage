import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const getContext = () => {
    // 取得顧客服務資訊
    return apiClient.get('/customer_service')
}