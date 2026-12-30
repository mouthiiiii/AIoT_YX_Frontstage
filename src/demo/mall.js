// 展示用的虛構商場資料與示意圖，全部由程式產生，與任何真實商場或品牌無關。
const FONT = 'font-family="Noto Sans TC,Arial,sans-serif"'
// 結尾的 # 讓畫面在網址後面加上 ?m=... 時，圖片仍然可以顯示
const svg = (w, h, body) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}#`

const PALETTE = [['#33c2d7', '#dff5f8'], ['#e88f6d', '#fbe6dc'], ['#7c8fd6', '#e3e7f8'], ['#d9a02b', '#fff1cf'], ['#6fae86', '#e0f1e6'], ['#c07fb0', '#f5e5f1']]

// 200 × 200 畫布上的圖形
const SHAPES = {
  bag: '<path d="M50 80h100l12 85H38z"/><path d="M72 80V62c0-38 56-38 56 0v18" fill="none" stroke-width="9"/>',
  top: '<path d="M70 40L28 62l16 38 18-8v72h76V92l18 8 16-38-42-22c-8 20-52 20-60 0z"/>',
  dress: '<path d="M78 34c4 20 40 20 44 0l10 46-12 18 34 70H46l34-70-12-18z"/>',
  shoe: '<path d="M34 74c20 14 34 10 44-8l38 42c14 12 50 8 54 30v14H34z"/>',
  toy: '<circle cx="100" cy="76" r="36"/><circle cx="70" cy="44" r="15"/><circle cx="130" cy="44" r="15"/><path d="M66 112h68l10 56H56z"/>',
  bottle: '<path d="M84 34h32v28H84zM70 62h60a8 8 0 0 1 8 8v92H62V70a8 8 0 0 1 8-8z"/>',
  cup: '<path d="M54 58h80v56a40 40 0 0 1-80 0zM60 160h68v10H60z"/><path d="M134 72c34-6 34 44 0 40" fill="none" stroke-width="9"/>',
  bowl: '<path d="M34 90h132c0 44-28 70-66 70s-66-26-66-70z"/><path d="M76 74V48M100 74V40M124 74V48" fill="none" stroke-width="9" stroke-linecap="round"/>',
  chair: '<path d="M62 34h76v66H62zM52 100h96v18H52zM58 118h12v50H58zM130 118h12v50h-12z"/>',
  lamp: '<path d="M72 36h56l24 62H48zM95 98h10v58h-10zM68 156h64v12H68z"/>',
  star: '<path d="M100 30l21 45 49 6-36 34 9 49-43-24-43 24 9-49-36-34 49-6z"/>',
  gift: '<path d="M40 88h120v80H40zM32 60h136v24H32z"/><path d="M100 60c-50-6-40-46 0 0 40-46 50-6 0 0" fill="none" stroke-width="9"/>',
}
const shape = (kind, color, t) => `<g transform="${t}" fill="${color}" stroke="${color}">${SHAPES[kind]}</g>`
const pad = (n) => String(n).padStart(2, '0')

// [編號, 樓層, 分類, 次分類, 圖形, 介紹]
const SOURCE = [
  [1, 'B1', '美食餐飲', '美味小吃', 'bowl', '現煮湯麵與家常小菜，點餐後約十分鐘上桌。'],
  [2, 'B1', '美食餐飲', '輕食/速食', 'cup', '三明治、沙拉與濃湯，適合想快速用餐的人。'],
  [3, 'B1', '美食餐飲', '主題餐廳', 'bowl', '以森林為主題的餐廳，提供四到八人的大桌。'],
  [4, 'B1', '運動/戶外', '', 'shoe', '慢跑鞋與健走裝備，現場可以試穿並走一小段測試坡道。'],
  [5, 'B1', '運動/戶外', '', 'bottle', '露營與登山用品，也提供裝備保養服務。'],
  [6, '1F', '美食餐飲', '甜品/飲品', 'cup', '手沖咖啡與當日現烤的點心。'],
  [7, '1F', '生活便利', '', 'bottle', '日常用品與常備藥妝，營業到閉館前十分鐘。'],
  [8, '1F', '女性商品', '', 'bag', '小巧實用的包款，從隨身小包到筆電大包都有。'],
  [9, '1F', '生活便利', '', 'gift', '禮品包裝與卡片，可以代寫祝福小卡。'],
  [10, '1F', '美食餐飲', '甜品/飲品', 'cup', '水果冰沙與季節限定飲品。'],
  [11, '2F', '女性商品', '', 'dress', '每季推出少量款式，著重版型與細節。'],
  [12, '2F', '男性商品', '', 'top', '好整理的通勤襯衫與長褲，提供免費改褲長。'],
  [13, '2F', '服飾配件', '', 'top', '中性色系的基本款，單品之間可以自由混搭。'],
  [14, '2F', '服飾配件', '', 'bag', '帽子、圍巾與皮帶等配件，適合送禮。'],
  [15, '2F', '男性商品', '', 'shoe', '正式與休閒兩用的皮鞋，附保養教學。'],
  [16, '3F', '童裝/玩具', '', 'toy', '玩偶與積木，店內有試玩區。'],
  [17, '3F', '童裝/玩具', '', 'top', '零到十歲的童裝，選用好清洗的布料。'],
  [18, '3F', '設計傢俱', '', 'chair', '小坪數適用的桌椅，可預約設計師到府丈量。'],
  [19, '3F', '設計傢俱', '', 'lamp', '燈具與層架，提供安裝服務。'],
  [20, '4F', '居家生活', '', 'lamp', '寢具、香氛與收納用品。'],
  [21, '4F', '居家生活', '', 'bottle', '餐具與廚房用品，每週末有料理示範。'],
  [22, '4F', '休閒育樂', '', 'star', '桌遊與手作教室，可以單次報名。'],
  [23, '4F', '休閒育樂', '', 'toy', '親子遊戲空間，一位兒童須由一位成人陪同。'],
]

export const demoUrl = () => location.href.split('#')[0]

const logo = (no, kind) => {
  const [main, light] = PALETTE[no % PALETTE.length]
  return svg(456, 340, `<rect width="456" height="340" fill="${light}"/>${shape(kind, main, 'translate(138 22) scale(.9)')}<text x="228" y="290" text-anchor="middle" ${FONT} font-size="44" font-weight="700" fill="#393334">示範品牌 ${pad(no)}</text>`)
}
export const picture = (no, kind, title, sub = '', w = 1080, h = 656) => {
  const [main, light] = PALETTE[no % PALETTE.length]
  const s = Math.min(w, h) / 270
  const portrait = h > w
  const x = portrait ? w / 2 : 80
  const a = portrait ? 'middle' : 'start'
  const y = portrait ? h * 0.72 : h / 2
  return svg(w, h, `<rect width="${w}" height="${h}" fill="${light}"/><circle cx="${portrait ? w / 2 : w * 0.76}" cy="${portrait ? h * 0.36 : h / 2}" r="${Math.min(w, h) * 0.4}" fill="#fff" opacity=".7"/>
    ${shape(kind, main, `translate(${(portrait ? w / 2 : w * 0.76) - 100 * s} ${(portrait ? h * 0.36 : h / 2) - 100 * s}) scale(${s})`)}
    <text x="${x}" y="${y}" text-anchor="${a}" ${FONT} font-size="68" font-weight="700" fill="#393334">${title}</text>
    <text x="${x}" y="${y + 62}" text-anchor="${a}" ${FONT} font-size="34" fill="#575757">${sub}</text>`)
}

export const BRANDS = SOURCE.map(([no, floor, category, sub, kind, detail]) => ({
  no, kind, floor, category, sub_category: sub,
  brand_name: `示範品牌 ${pad(no)}`,
  building: no % 2 ? 'A 區' : 'B 區',
  tel: '（示範）服務台轉接',
  logo: { url: logo(no, kind) },
  web: demoUrl(),
  book: category === '美食餐飲' ? demoUrl() : '',
  detail: `${detail}\n\n營業時間　11:00 – 21:30\n\n（品牌與內容皆為虛構）`,
}))

// ---- 樓層地圖：上下兩排店面，中間是走道 ----
const W = 1080
const H = 382
const HERE = { x: 540, y: 191 } // 機台位置（1F 大廳）
const LIFT = { x: 905, y: 191 }
const FACILITY = { 廁所: { x: 1010, y: 100, t: 'WC' }, 哺乳室: { x: 1010, y: 282, t: '哺乳' }, ATM: { x: 70, y: 100, t: 'ATM' }, 電梯: { ...LIFT, t: '電梯' }, 手扶梯: { x: 190, y: 191, t: '手扶梯' } }

function slots(floor) {
  const list = BRANDS.filter((b) => b.floor === floor)
  const top = list.slice(0, Math.ceil(list.length / 2))
  const bottom = list.slice(Math.ceil(list.length / 2))
  const place = (row, y) => row.map((b, i) => {
    const w = 810 / row.length
    return { b, x: 135 + i * w, y, w: w - 12, h: 120 }
  })
  return [...place(top, 24), ...place(bottom, 238)]
}
const spotOf = (floor, target) => {
  if (FACILITY[target]) return FACILITY[target]
  const s = slots(floor).find((x) => x.b.brand_name === target)
  return s && { x: s.x + s.w / 2, y: s.y === 24 ? 144 : 238 }
}
const pin = (p, color, label) => `<g transform="translate(${p.x - 27} ${p.y - 51}) scale(1.5)"><path d="M18 34C8 22 5 18 5 13a13 13 0 0 1 26 0c0 5-3 9-13 21z" fill="${color}"/><circle cx="18" cy="13" r="5" fill="#fff"/></g><text x="${p.x}" y="${p.y + 24}" text-anchor="middle" ${FONT} font-size="20" font-weight="700" fill="${color}">${label}</text>`

export function floorMap(floor, { from, to, target, here } = {}) {
  const shops = slots(floor).map(({ b, x, y, w, h }) => {
    const on = b.brand_name === target
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${on ? '#f6ab00' : PALETTE[b.no % 6][1]}" stroke="${on ? '#a17d3f' : '#d5d5d5'}" stroke-width="3"/><text x="${x + w / 2}" y="${y + 70}" text-anchor="middle" ${FONT} font-size="${w > 190 ? 26 : 20}" font-weight="700" fill="${on ? '#fff' : '#575757'}">${w > 190 ? b.brand_name : pad(b.no)}</text>`
  }).join('')
  const rooms = Object.entries(FACILITY).map(([name, p]) => `<rect x="${p.x - 38}" y="${p.y - 26}" width="76" height="52" rx="10" fill="${name === target ? '#a17d3f' : '#fff'}" stroke="#a17d3f" stroke-width="3"/><text x="${p.x}" y="${p.y + 8}" text-anchor="middle" ${FONT} font-size="22" font-weight="700" fill="${name === target ? '#fff' : '#a17d3f'}">${p.t}</text>`).join('')
  const line = from && to
    ? `<path d="M${from.x} ${from.y}H${to.x}V${to.y}" fill="none" stroke="#d7352b" stroke-width="8" stroke-dasharray="4 16" stroke-linecap="round" stroke-linejoin="round"><animate attributeName="stroke-dashoffset" from="40" to="0" dur="1s" repeatCount="indefinite"/></path>` : ''
  return svg(W, H, `<rect x="16" y="10" width="1048" height="362" rx="22" fill="#fffaf0" stroke="#d9c9a8" stroke-width="4"/>${shops}${rooms}${line}${here ? pin(HERE, '#d7352b', '現在位置') : ''}`)
}

// 從機台（1F）到目的地。不同樓層時回傳兩張圖：先到電梯，再到店家
export function route(target) {
  const brand = BRANDS.find((b) => b.brand_name === target)
  if (!brand && !FACILITY[target]) return []
  const floor = brand ? brand.floor : '1F'
  if (floor === '1F') return [{ floor, url: floorMap('1F', { from: HERE, to: spotOf('1F', target), target, here: true }) }]
  return [
    { floor: '1F', url: floorMap('1F', { from: HERE, to: LIFT, target: '電梯', here: true }) },
    { floor, url: floorMap(floor, { from: LIFT, to: spotOf(floor, target), target }) },
  ]
}

// ---- 最新消息 ----
const NEWS = [
  ['全館活動', '週末市集', '06/06 – 06/28', '1F 大廳', 'star', '每週六、日下午在 1 樓大廳舉辦，邀請手作攤位與街頭表演。'],
  ['全館活動', '舊衣回收日', '06/13 – 06/14', '3F 服務台', 'top', '帶三件乾淨的舊衣，就能換一張 50 元折價券。'],
  ['全館活動', '夏夜電影院', '06/20 – 07/11', '4F 露台', 'lamp', '每週五晚上七點開演，座位有限，現場排隊入場。'],
  ['品牌訊息', '新品牌進駐', '06/01 起', '3F', 'chair', '示範品牌 18 正式開幕，現場提供免費丈量諮詢。'],
  ['品牌訊息', '咖啡試飲會', '06/07', '1F', 'cup', '示範品牌 06 帶來三款新豆，前五十名免費試飲。'],
  ['特賣活動', '換季出清', '06/15 – 06/30', '2F', 'dress', '指定服飾兩件八折，數量有限，售完為止。'],
  ['特賣活動', '運動用品週', '06/08 – 06/14', 'B1', 'shoe', '單筆滿 2,000 元折 200 元。'],
  ['會員好康', '生日禮', '全年', '3F 服務台', 'gift', '壽星當月出示會員卡，可以領取小禮物一份。'],
  ['會員好康', '點數兩倍', '每月 15 日', '全館', 'star', '每月 15 日消費，會員點數兩倍計算。'],
  ['公告專區', '電梯保養公告', '06/10', 'B 區電梯', 'bottle', '保養期間請改搭 A 區電梯或手扶梯，造成不便敬請見諒。'],
]
export const NEWS_LIST = NEWS.map(([tab, name, time, note, kind, text], i) => ({
  tab, info_name: name, info_time: time, note, original_rank: i + 1,
  info_image: { url: picture(i, kind, name, time) },
  detail: `${text}\n\n地點：${note}\n時間：${time}\n\n（活動內容皆為虛構）`,
}))

const MEMBER = [
  ['會員分級說明', '所有會員', 'star', '年度消費滿 5,000 元升級為銀卡，滿 20,000 元升級為金卡。'],
  ['停車優惠', '銀卡以上', 'gift', '銀卡每日可免費停車一小時，金卡兩小時。'],
  ['推薦好友', '所有會員', 'toy', '推薦一位朋友加入會員，雙方各得 30 點。'],
]
export const MEMBER_LIST = MEMBER.map(([name, note, kind, text], i) => ({
  info_name: name, note, info_time: '全年適用', info_original_rank: i + 1,
  info_image: { url: picture(i + 3, kind, name, note) },
  detail: `${text}\n\n（會員制度為虛構）`,
}))

export const BANNERS = [
  { info_name: '週末市集', kind: 'star', sub: '六日下午，1 樓大廳' },
  { info_name: '換季出清', kind: 'dress', sub: '指定服飾兩件八折' },
  { info_name: '點數兩倍', kind: 'gift', sub: '每月 15 日，全館適用' },
].map((b, i) => ({
  info_name: b.info_name, rank: i + 1, standby_rank: i + 1, play_type: 'info', play_times: 5, play_times_standby: 5,
  image: picture(i + 1, b.kind, b.info_name, b.sub),
  poster: picture(i + 1, b.kind, b.info_name, b.sub, 1024, 1450),
}))

// ---- 交通與顧客服務 ----
const road = (label, color, extra) => svg(984, 520, `<rect width="984" height="520" rx="20" fill="#f3f0e8"/><path d="M0 120h984M0 420h984M180 0v520M800 0v520" stroke="#fff" stroke-width="44"/><text x="430" y="130" ${FONT} font-size="24" fill="#9a9a9a">示範一路</text><text x="430" y="430" ${FONT} font-size="24" fill="#9a9a9a">示範二路</text><rect x="320" y="190" width="350" height="170" rx="14" fill="#f6ab00"/><text x="495" y="290" text-anchor="middle" ${FONT} font-size="44" font-weight="700" fill="#fff">示範廣場</text>${extra}<rect x="24" y="24" width="190" height="60" rx="30" fill="${color}"/><text x="119" y="64" text-anchor="middle" ${FONT} font-size="30" font-weight="700" fill="#fff">${label}</text>`)
const dot = (x, y, t, c) => `<circle cx="${x}" cy="${y}" r="26" fill="${c}"/><text x="${x}" y="${y + 9}" text-anchor="middle" ${FONT} font-size="24" font-weight="700" fill="#fff">${t}</text>`
const timetable = svg(984, 1200, `<rect width="984" height="1200" fill="#fff"/><text x="492" y="100" text-anchor="middle" ${FONT} font-size="48" font-weight="700" fill="#393334">接駁車時刻表（示範）</text>${Array.from({ length: 12 }, (_, i) => `<rect x="60" y="${150 + i * 82}" width="864" height="72" fill="${i % 2 ? '#fff' : '#fff4df'}"/><text x="180" y="${198 + i * 82}" text-anchor="middle" ${FONT} font-size="34" font-weight="700" fill="#a17d3f">${pad(10 + i)} 時</text><text x="560" y="${198 + i * 82}" text-anchor="middle" ${FONT} font-size="34" fill="#575757">00　　20　　40</text>`).join('')}`)
const row = (traffic_type, transportation, title, content, { image = '', buttonText = '', button = '' } = {}) => ({ traffic_type, transportation, title, content, content_image: { url: button, buttonText }, image: { url: image } })
export const TRAFFIC = [
  row('停車資訊', '汽車', '汽車費率與折抵', '每小時 60 元\n消費滿 500 元折抵 1 小時\n消費滿 1,000 元折抵 2 小時', { image: road('停車資訊', '#e88f6d', dot(250, 420, 'P', '#d7352b') + dot(740, 120, 'P', '#d7352b')) }),
  row('停車資訊', '機車', '機車費率與折抵', '每小時 15 元，當日最高 90 元\n消費滿 200 元折抵 1 小時', { image: road('停車資訊', '#e88f6d', dot(180, 270, 'P', '#d7352b')) }),
  row('停車資訊', '注意事項', '其他注意事項', '離場前請先到繳費機確認。\n一張發票限折抵一台車。\n（費率與規則皆為虛構）'),
  row('自行開車', '', '國道', '下交流道後往示範一路方向，約五分鐘抵達。', { image: road('自行開車', '#7c8fd6', dot(800, 270, '入', '#7c8fd6')) }),
  row('搭乘公車', '', '示範廣場站', '示範 1、示範 2、示範 3 路', { image: road('搭乘公車', '#6fae86', dot(420, 120, '站', '#6fae86') + dot(620, 420, '站', '#6fae86')) }),
  row('搭乘公車', '', '免費接駁車', '每 20 分鐘一班', { buttonText: '時刻表', button: timetable }),
  row('搭乘火車', '', '示範車站', '南站出口步行約 10 分鐘。', { image: road('搭乘火車', '#33c2d7', dot(80, 270, '站', '#33c2d7')) }),
]
export const SERVICE = [
  ['無障礙服務', '無障礙化妝室（B1、1F、2F）\n免費輪椅出借（3F 服務台）'],
  ['嬰幼童服務', '免費嬰兒車出借（3F 服務台）\n哺集乳室（1F）'],
  ['服務台', '購物諮詢、失物招領、尋人廣播（3F 服務台）'],
  ['便利服務', '自動提款機（1F）\n行動電源租借（1F、3F）\n會員點數補登（3F 服務台）'],
].map(([title, content], i) => ({ rank: i + 1, title, content, content_image: { url: '', buttonText: '' }, image: { url: '' } }))
