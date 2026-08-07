import { craftByCategory } from './craft'

/**
 * 商品数据
 * 规格、容量、尺寸等为演示占位，请按实际商品核对修改。
 * 商品主图放在 public/images/products/ 下，图片路径改这里的 image 字段即可。
 */

const mugSpecs = [
  { label: '系列', value: '彩铅日常系列' },
  { label: '品类', value: '马克杯' },
  { label: '工艺', value: '热升华转印 · 高温烘烤' },
  { label: '材质', value: '光滑釉面陶瓷' },
  { label: '容量', value: '约 350ml' },
  { label: '规格', value: '口径约 8cm · 高约 9.5cm' },
  { label: '产地', value: '中国' },
]

const kettleSpecs = [
  { label: '系列', value: '田野动物系列' },
  { label: '品类', value: '水壶' },
  { label: '工艺', value: '热升华转印 · 高温烘烤' },
  { label: '材质', value: '光滑釉面陶瓷壶身' },
  { label: '容量', value: '约 500ml' },
  { label: '规格', value: '壶高约 20cm' },
  { label: '产地', value: '中国' },
]

const coasterSpecs = [
  { label: '系列', value: '田野动物系列' },
  { label: '品类', value: '杯垫' },
  { label: '工艺', value: '热升华转印 · 高温热压' },
  { label: '材质', value: '陶瓷（光滑印刷层）' },
  { label: '尺寸', value: '直径约 10cm' },
  { label: '厚度', value: '约 6mm' },
  { label: '产地', value: '中国' },
]

export const products = [
  {
    slug: 'mug-go',
    name: '马克杯 · 加油！',
    series: '彩铅日常系列',
    seriesEn: 'COLORED PENCIL · DAILY',
    category: '马克杯',
    tagline: '把一句「加油」，印进每一个清晨',
    desc: '彩铅质感的笔触与手写字体，让日常的一杯水也有了温度。杯身图案经高温烘烤永久附着，陪伴每一次工作与学习。',
    image: '/images/products/mug-go.jpg',
    craft: craftByCategory.mug,
    specs: mugSpecs,
  },
  {
    slug: 'mug-morning',
    name: '马克杯 · 早上好！',
    series: '彩铅日常系列',
    seriesEn: 'COLORED PENCIL · DAILY',
    category: '马克杯',
    tagline: '用一杯早安的温度，开启新的一天',
    desc: '手绘彩铅的温柔笔触，配上一句问候。图案经高温烘烤永久附着于杯身，耐洗刷、久附着，让每个清晨都有好心情。',
    image: '/images/products/mug-morning.jpg',
    craft: craftByCategory.mug,
    specs: mugSpecs,
  },
  {
    slug: 'mug-welcome',
    name: '马克杯 · 欢迎！',
    series: '彩铅日常系列',
    seriesEn: 'COLORED PENCIL · DAILY',
    category: '马克杯',
    tagline: '一句「欢迎」，是家里最温柔的仪式感',
    desc: '为到访的友人递上一杯热茶，杯身上的问候就是最好的开场。图案清晰细腻，永久附着，经得起日日使用。',
    image: '/images/products/mug-welcome.jpg',
    craft: craftByCategory.mug,
    specs: mugSpecs,
  },
  {
    slug: 'kettle-tea',
    name: '水壶 · 下午茶',
    series: '田野动物系列',
    seriesEn: 'MEADOW ANIMALS · TEA TIME',
    category: '水壶',
    tagline: '为下午茶时光，准备一壶好心情',
    desc: '田野里的小动物们围坐一桌，把下午茶的热闹留在壶身上。图案环绕壶体一周，经高温烘烤永久附着，耐洗刷、久附着。',
    image: '/images/products/kettle-tea.jpg',
    craft: craftByCategory.kettle,
    specs: kettleSpecs,
  },
  {
    slug: 'kettle-nap',
    name: '水壶 · 午休',
    series: '田野动物系列',
    seriesEn: 'MEADOW ANIMALS · NAP TIME',
    category: '水壶',
    tagline: '让午后的一壶水，也带着悠闲的节奏',
    desc: '小动物们打盹的午后，安静又治愈。图案经两次高温烘烤均匀附着于壶身，色彩饱满、经久耐用，为慢下来的时光添一点趣味。',
    image: '/images/products/kettle-nap.jpg',
    craft: craftByCategory.kettle,
    specs: kettleSpecs,
  },
  {
    slug: 'coaster-banquet',
    name: '杯垫 · 宴会',
    series: '田野动物系列',
    seriesEn: 'MEADOW ANIMALS · BANQUET',
    category: '杯垫',
    tagline: '一席宴会，连杯垫都讲究',
    desc: '小动物们的宴会热闹非凡，也为你的桌面添一份仪式感。图案经高温热压与印刷层融为一体，耐磨损、久附着。',
    image: '/images/products/coaster-banquet.jpg',
    craft: craftByCategory.coaster,
    specs: coasterSpecs,
  },
  {
    slug: 'coaster-orchard',
    name: '杯垫 · 苹果园',
    series: '田野动物系列',
    seriesEn: 'MEADOW ANIMALS · ORCHARD',
    category: '杯垫',
    tagline: '把苹果园的丰收，留在桌面上',
    desc: '满载苹果的小推车，把丰收的喜悦带回桌前。图案经高温热压牢固附着，耐磨损、久附着，日常使用无忧。',
    image: '/images/products/coaster-orchard.jpg',
    craft: craftByCategory.coaster,
    specs: coasterSpecs,
  },
]
