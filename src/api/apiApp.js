import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postUpload = (formData) => {
    // 取得會員專區內頁內容
    return apiClient.post('/upload', formData)
}

export const getLabelInput = (params) => {
    return apiClient.get('/label_input', { params })
}

export const getMachineLocation = () => {
    return apiClient.get('/machine_location')
}

export const postTrafficInfo = (params) => {
    // 取得交通資訊資料
    return apiClient.post('/traffic_info', null, { params })
}

export const getCustomerService = () => {
    // 取得顧客服務資料
    return apiClient.get('/customer_service')
}

export const postGetRoute = (params) => {
    // 取得地圖指引路徑
    return apiClient.post('/get_route', null, { params })
}