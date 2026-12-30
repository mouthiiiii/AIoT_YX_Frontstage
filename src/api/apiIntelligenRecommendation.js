import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const getDetectedRecommendation = () => {
    // 取得智能推薦資料
    return apiClient.get('/detected_recommendation')
}