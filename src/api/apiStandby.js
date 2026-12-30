import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const getGetBanners = (params) => {
    // 取得banner資料
    return apiClient.get('/get_banners', { params })
}