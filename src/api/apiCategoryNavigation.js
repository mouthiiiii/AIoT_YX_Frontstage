import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
   
})

export const postListBrandsCategory = (params) => {
    // 取得品牌導覽列表
    return apiClient.post('/list_brands_category', null, { params })
}

export const postBrandInformation = (params) => {
    // 取得品牌內頁資料
    return apiClient.post('/brand_information', null, { params })
}

export const postBrandPhotos = (params) => {
    // 取得品牌內頁輪播
    return apiClient.post('/brand_photos', null, { params })
}