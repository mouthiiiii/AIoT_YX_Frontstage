import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postListBrands = (params) => {
    // 取得樓層導覽列表
    return apiClient.post('/list_brands', null, { params })
}

export const postFloorMap = (params) => {
    // 取得樓層導覽地圖
    // 顧客服務也使用這支API
    return apiClient.post('/floor_map', null, { params })
}

export const postBrandInformation = (params) => {
    // 取得品牌內頁資料
    return apiClient.post('/brand_information', null, { params })
}

export const postBrandPhotos = (params) => {
    // 取得品牌內頁輪播
    return apiClient.post('/brand_photos', null, { params })
}
