import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postInformation = (params) => {
    // 取得最新消息列表
    return apiClient.post('/information', null, { params })
}

export const postInformationQRCode = (params) => {
    // 顯示最新消息QRcode網址
    return apiClient.post('/information_QRcode', null, { params })
}

export const postInformationPage = (params) => {
    // 取得最新消息內頁資訊
    return apiClient.post('/information_page', null, { params })
}