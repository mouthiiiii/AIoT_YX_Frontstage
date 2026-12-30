import axios from "axios"

const BASE_URL = import.meta.env.VITE_API_BASE || '/api'

const apiClient = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
      },
})

export const getListMembersInfo = () => {
    // 取得會員專區入口網列表
    return apiClient.get('/list_members_info')
}

export const postMemberInformation = (params) => {
    // 取得會員專區內頁內容
    return apiClient.post('/member_information', null, { params })
}