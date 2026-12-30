// 展示模式（VITE_DEMO=true）專用：攔截所有 axios 請求，改回傳假資料，
// 讓作品可以在 GitHub Pages 上獨立試玩，不會連到任何真實後端，也不會上傳照片或寄信。
import axios from 'axios'
import { installSafeStorage } from './safeStorage.js'
import { BANNERS, BRANDS, MEMBER_LIST, NEWS_LIST, SERVICE, TRAFFIC, demoUrl, floorMap, picture, route as guide } from './mall.js'

export { demoUrl }
export const isDemo = import.meta.env.VITE_DEMO === 'true'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

function reply(config) {
  const url = config.url || ''
  const p = config.params || {}
  if (url.includes('/machine_location')) return 'B' // 機台放在 1F
  if (url.includes('/get_banners')) return BANNERS.map(({ poster, ...b }) => ({ ...b, image: p.standby ? poster : b.image }))

  if (url.includes('/list_brands_category')) return BRANDS.filter((b) => b.category === p.category)
  if (url.includes('/list_brands')) {
    return BRANDS.filter((b) =>
      p.brands
        ? b.brand_name.includes(p.brands) || b.category.includes(p.brands)
        : (!p.floor || p.floor === 'all' || b.floor === p.floor) && (!p.category || p.category === '所有品牌' || b.category === p.category))
  }
  if (url.includes('/brand_information')) return BRANDS.find((b) => b.brand_name === p.brand) || {}
  if (url.includes('/brand_photos')) {
    const b = BRANDS.find((x) => x.brand_name === p.brand)
    return b ? [0, 1].map((i) => ({ info_name: '', image: picture(b.no + i, b.kind, b.brand_name, b.category) })) : []
  }
  if (url.includes('/floor_map')) return floorMap(p.floor, { here: p.floor === '1F' && p.guiding })
  if (url.includes('/get_route')) return guide(p.destination)
  if (url.includes('/detected_recommendation')) {
    // 沒有真的分析影像，隨機挑三個品牌
    return [...BRANDS].sort(() => Math.random() - 0.5).slice(0, 3)
  }

  if (url.includes('/information_QRcode')) return demoUrl()
  if (url.includes('/information_page')) {
    const n = NEWS_LIST.find((x) => x.info_name === p.info_name)
    return n ? { info_time: n.info_time, image: n.info_image, note: n.note, detail: n.detail } : {}
  }
  if (url.includes('/member_information')) {
    const m = MEMBER_LIST.find((x) => x.info_name === p.info_name)
    return m ? { info_name: m.info_name, info_time: m.info_time, image: m.info_image, info_image: m.info_image, note: m.note, detail: m.detail } : {}
  }
  if (url.includes('/information')) return NEWS_LIST.filter((n) => n.tab === p.tab_type)
  if (url.includes('/list_members_info')) return MEMBER_LIST.map((m) => ({ ...m }))

  if (url.includes('/traffic_info')) return TRAFFIC.filter((t) => t.traffic_type === p.info_type)
  if (url.includes('/customer_service')) return [...SERVICE]
  if (url.includes('/upload_camera') || url.includes('/sending_email')) return demoUrl()
  return { message: 'ok' }
}

if (isDemo) {
  installSafeStorage() // 作品集 iframe 裡儲存空間被封鎖時改用記憶體版本
  axios.defaults.adapter = async (config) => {
    await delay(250)
    return { data: reply(config), status: 200, statusText: 'OK', headers: {}, config, request: {} }
  }
}
