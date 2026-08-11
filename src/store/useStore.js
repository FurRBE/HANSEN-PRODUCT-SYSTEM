import { computed, reactive, watch } from 'vue'
import { dbGet, dbSet, fileDelete, fileGet, filePut } from './db'
import { seedCategories, seedProducts } from '@/data/seed'
import { applyScheme } from '@/data/schemes'
import {
  SAFE_CONSUMABLES,
  SAFE_DEVICES,
  SAFE_PARAM_VALUES,
  SAFE_STEP_DESCS,
} from '@/data/safeTexts'

export const store = reactive({
  ready: false,
  categories: [],
  products: [],
  colorSchemeId: 'warm',
  hideProcessInfo: false,
})

/** 上传图片的 blob 对象 URL 缓存（id -> objectURL） */
export const blobUrls = reactive({})

const loadingBlobs = new Set()
let persistTimer = null

async function persist() {
  const state = {
    categories: store.categories,
    products: store.products,
    colorSchemeId: store.colorSchemeId,
    hideProcessInfo: store.hideProcessInfo,
  }
  await dbSet('main', JSON.stringify(state))
}

function schedulePersist() {
  if (persistTimer) return
  persistTimer = setTimeout(() => {
    persistTimer = null
    persist().catch((error) => console.error('保存失败', error))
  }, 300)
}

watch(
  () => [store.categories, store.products, store.colorSchemeId],
  () => schedulePersist(),
  { deep: true },
)

export async function initStore() {
  if (store.ready) return
  try {
    const raw = await dbGet('main')
    if (raw) {
      const state = JSON.parse(raw)
      store.categories = state.categories || []
      store.products = state.products || []
      store.colorSchemeId = state.colorSchemeId || 'warm'
      store.hideProcessInfo = Boolean(state.hideProcessInfo)
    } else {
      store.categories = structuredClone(seedCategories)
      store.products = structuredClone(seedProducts)
      store.hideProcessInfo = false
      await persist()
    }
  } catch (error) {
    console.error('读取本地数据失败，使用初始数据', error)
    store.categories = structuredClone(seedCategories)
    store.products = structuredClone(seedProducts)
    store.hideProcessInfo = false
  }
  store.categories.forEach(normalizeCategory)
  applyScheme(store.colorSchemeId)
  store.ready = true
}

/**
 * 兼容旧数据：为工艺相关字段补齐简化版（安全）文案
 */
function normalizeCategory(category) {
  const craft = category?.modules?.craft
  if (craft) {
    ;(craft.params || []).forEach((param) => {
      if (!param.safeValue) param.safeValue = SAFE_PARAM_VALUES[param.label] || ''
    })
    ;(craft.steps || []).forEach((step) => {
      if (!step.safeDesc) step.safeDesc = SAFE_STEP_DESCS[step.desc] || ''
    })
  }
  const equipment = category?.modules?.equipment
  if (equipment) {
    ;(equipment.devices || []).forEach((device) => {
      const safe = SAFE_DEVICES[device.name]
      if (!device.safeName) device.safeName = safe?.safeName || ''
      if (!device.safeNote) device.safeNote = safe?.safeNote || ''
      if (!device.safeItemsText) device.safeItemsText = safe?.safeItemsText || ''
    })
    if (!equipment.consumablesSafe || equipment.consumablesSafe.length === 0) {
      equipment.consumablesSafe = structuredClone(SAFE_CONSUMABLES)
    }
  }
}

export function setColorScheme(id) {
  store.colorSchemeId = id
  applyScheme(id)
}

export function setHideProcessInfo(value) {
  store.hideProcessInfo = Boolean(value)
}

function newId(prefix = '') {
  const rand =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID().slice(0, 8)
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
  return `${prefix}${prefix ? '-' : ''}${rand}`
}

export async function uploadImage(file) {
  const id = newId('img')
  await filePut(id, file)
  return { type: 'blob', id }
}

export async function removeImage(ref) {
  if (!ref || typeof ref !== 'object' || !ref.id) return
  if (blobUrls[ref.id]) {
    URL.revokeObjectURL(blobUrls[ref.id])
    delete blobUrls[ref.id]
  }
  loadingBlobs.delete(ref.id)
  await fileDelete(ref.id)
}

export async function ensureBlobUrl(id) {
  if (!id || blobUrls[id] || loadingBlobs.has(id)) return blobUrls[id]
  loadingBlobs.add(id)
  try {
    const blob = await fileGet(id)
    if (blob) blobUrls[id] = URL.createObjectURL(blob)
  } finally {
    loadingBlobs.delete(id)
  }
  return blobUrls[id]
}

/**
 * 将图片引用解析为可渲染的 URL（字符串路径原样返回，blob 引用异步取回对象 URL）
 */
export function useImageSrc(source) {
  const valueRef = typeof source === 'function' ? computed(source) : source
  const src = computed(() => {
    const value = valueRef.value
    if (!value) return ''
    if (typeof value === 'string') return value
    if (value.type === 'blob') return blobUrls[value.id] || ''
    return ''
  })
  watch(
    () => {
      const value = valueRef.value
      return value && typeof value === 'object' ? value.id : null
    },
    (id) => {
      if (id) ensureBlobUrl(id)
    },
    { immediate: true },
  )
  return src
}

export async function ensureAllImages(product) {
  const category = store.categories.find((item) => item.id === product.categoryId)
  const modules = category?.modules || {}
  const refs = [
    product.image,
    ...(modules.craft?.steps || []).map((step) => step.image),
    ...(modules.equipment?.devices || []).map((device) => device.image),
  ]
  await Promise.all(
    refs.filter(Boolean).map(async (ref) => {
      if (typeof ref === 'object' && ref.type === 'blob' && ref.id) {
        await ensureBlobUrl(ref.id)
      }
    }),
  )
}

export function createEmptyCategory() {
  return {
    id: '',
    productType: '',
    ipSeries: '',
    manufacturer: '',
    modules: {
      info: {
        enabled: true,
        overline: 'Basic Info',
        title: '商品信息',
        desc: '',
        specs: [],
      },
      features: {
        enabled: true,
        overline: 'Highlights',
        title: '工艺亮点',
        items: [],
      },
      craft: {
        enabled: true,
        overline: 'The Process',
        title: '工艺流程',
        intro: '',
        params: [],
        steps: [],
      },
      equipment: {
        enabled: true,
        overline: 'Equipment',
        title: '设备与耗材',
        intro: '',
        devices: [],
        consumables: [],
        consumablesSafe: [],
      },
      footer: {
        enabled: true,
        title: '品牌页脚',
      },
    },
  }
}

export function saveCategory(category) {
  if (category.id) {
    const index = store.categories.findIndex((item) => item.id === category.id)
    if (index >= 0) store.categories.splice(index, 1, category)
  } else {
    store.categories.push({ ...category, id: newId('cat') })
  }
}

export function deleteCategory(id) {
  const index = store.categories.findIndex((item) => item.id === id)
  if (index >= 0) store.categories.splice(index, 1)
}

export function createEmptyProduct() {
  return {
    id: '',
    categoryId: store.categories[0]?.id || '',
    name: '',
    subtitle: '',
    desc: '',
    image: '',
  }
}

export function saveProduct(product) {
  if (product.id) {
    const index = store.products.findIndex((item) => item.id === product.id)
    if (index >= 0) store.products.splice(index, 1, product)
  } else {
    store.products.push({ ...product, id: newId('prod') })
  }
}

export function deleteProduct(id) {
  const index = store.products.findIndex((item) => item.id === id)
  if (index >= 0) store.products.splice(index, 1)
}

export function categoryById(id) {
  return computed(() => store.categories.find((item) => item.id === id) || null)
}
