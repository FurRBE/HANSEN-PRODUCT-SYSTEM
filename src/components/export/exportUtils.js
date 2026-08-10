import html2canvas from 'html2canvas-pro'
import { ensureAllImages, store } from '@/store/useStore'

export const EXPORT_WIDTH = 750
export const SCALE = 2

const DEFAULT_NAMES = {
  info: '商品信息',
  features: '工艺亮点',
  craft: '工艺流程',
  equipment: '设备与耗材',
  footer: '结尾',
}

function pad(n) {
  return String(n).padStart(2, '0')
}

function sectionNamesFor(category) {
  const names = { hero: '封面' }
  const modules = category?.modules || {}
  Object.keys(DEFAULT_NAMES).forEach((key) => {
    if (modules[key]?.enabled) {
      names[key] = modules[key].title || DEFAULT_NAMES[key]
    }
  })
  return names
}

function canvasToBlob(canvas, format) {
  return new Promise((resolve, reject) => {
    const isPng = format === 'png'
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob)
        else reject(new Error('图片生成失败'))
      },
      isPng ? 'image/png' : 'image/jpeg',
      isPng ? undefined : 0.92,
    )
  })
}

async function waitForStage(stage) {
  await document.fonts?.ready
  const images = Array.from(stage.querySelectorAll('img'))
  await Promise.allSettled(
    images.map((img) =>
      img.decode ? img.decode().catch(() => {}) : Promise.resolve(),
    ),
  )
  await new Promise((resolve) => setTimeout(resolve, 150))
}

export async function captureSections(stage, onMessage = () => {}) {
  await waitForStage(stage)
  const backgroundColor = getComputedStyle(stage).backgroundColor || '#f6f1e8'
  const sections = Array.from(stage.querySelectorAll('[data-section]'))
  const result = []
  for (let i = 0; i < sections.length; i += 1) {
    const el = sections[i]
    onMessage(`正在生成板块 ${i + 1}/${sections.length}`)
    const canvas = await html2canvas(el, {
      width: EXPORT_WIDTH,
      height: el.offsetHeight,
      scale: SCALE,
      useCORS: true,
      backgroundColor,
      logging: false,
      scrollX: 0,
      scrollY: 0,
    })
    result.push({ key: el.getAttribute('data-section'), canvas })
  }
  return result
}

export function mergeCanvases(canvases, backgroundColor) {
  const width = EXPORT_WIDTH * SCALE
  const height = canvases.reduce((sum, item) => sum + item.canvas.height, 0)
  const merged = document.createElement('canvas')
  merged.width = width
  merged.height = height
  const ctx = merged.getContext('2d')
  ctx.fillStyle = backgroundColor
  ctx.fillRect(0, 0, width, height)
  let y = 0
  canvases.forEach(({ canvas }) => {
    ctx.drawImage(canvas, 0, y)
    y += canvas.height
  })
  return merged
}

export function sliceCanvas(canvas, chunkPx, backgroundColor) {
  const chunks = []
  const total = canvas.height
  const count = Math.max(1, Math.ceil(total / chunkPx))
  for (let i = 0; i < count; i += 1) {
    const height = Math.min(chunkPx, total - i * chunkPx)
    const chunk = document.createElement('canvas')
    chunk.width = canvas.width
    chunk.height = height
    const ctx = chunk.getContext('2d')
    ctx.fillStyle = backgroundColor
    ctx.fillRect(0, 0, canvas.width, height)
    ctx.drawImage(
      canvas,
      0,
      i * chunkPx,
      canvas.width,
      height,
      0,
      0,
      canvas.width,
      height,
    )
    chunks.push(chunk)
  }
  return chunks
}

export async function exportProduct(
  product,
  {
    mode = 'sections',
    chunkCssPx = 1500,
    format = 'jpeg',
    includeFull = false,
  } = {},
  onMessage = () => {},
  stageElement = null,
) {
  const stage = stageElement || document.querySelector('[data-export-stage]')
  if (!stage) throw new Error('导出舞台未就绪')

  await ensureAllImages(product)
  const category = store.categories.find((item) => item.id === product.categoryId)
  const names = sectionNamesFor(category)
  const canvases = await captureSections(stage, onMessage)
  const backgroundColor =
    getComputedStyle(stage).backgroundColor || '#f6f1e8'
  const ext = format === 'png' ? 'png' : 'jpg'
  const files = []

  if (mode === 'sections') {
    for (let i = 0; i < canvases.length; i += 1) {
      const { key, canvas } = canvases[i]
      const name = `${pad(i + 1)}-${names[key] || key}.${ext}`
      onMessage(`正在导出 ${name}`)
      files.push({ name, blob: await canvasToBlob(canvas, format) })
    }
    return files
  }

  onMessage('正在合并长图')
  const merged = mergeCanvases(canvases, backgroundColor)
  const chunks = sliceCanvas(merged, chunkCssPx * SCALE, backgroundColor)
  for (let i = 0; i < chunks.length; i += 1) {
    const name = `${pad(i + 1)}.${ext}`
    onMessage(`正在导出 ${name}`)
    files.push({ name, blob: await canvasToBlob(chunks[i], format) })
  }
  if (includeFull) {
    onMessage('正在导出整图')
    files.push({ name: `整图.${ext}`, blob: await canvasToBlob(merged, format) })
  }
  return files
}
