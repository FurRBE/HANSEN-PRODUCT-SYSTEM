import html2canvas from 'html2canvas-pro'

export const EXPORT_WIDTH = 750
export const SCALE = 2

export const SECTION_NAMES = {
  hero: '封面',
  info: '商品信息',
  features: '工艺亮点',
  craft: '工艺流程',
  equipment: '设备与耗材',
  footer: '结尾',
}

function pad(n) {
  return String(n).padStart(2, '0')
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

/**
 * 将舞台中每个 [data-section] 板块截图为独立 canvas
 */
export async function captureSections(stage, onMessage = () => {}) {
  await waitForStage(stage)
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
      backgroundColor: '#f6f1e8',
      logging: false,
      scrollX: 0,
      scrollY: 0,
    })
    result.push({ key: el.getAttribute('data-section'), canvas })
  }
  return result
}

/**
 * 将各板块合并为一张完整长图
 */
export function mergeCanvases(canvases) {
  const width = EXPORT_WIDTH * SCALE
  const height = canvases.reduce((sum, item) => sum + item.canvas.height, 0)
  const merged = document.createElement('canvas')
  merged.width = width
  merged.height = height
  const ctx = merged.getContext('2d')
  ctx.fillStyle = '#f6f1e8'
  ctx.fillRect(0, 0, width, height)
  let y = 0
  canvases.forEach(({ canvas }) => {
    ctx.drawImage(canvas, 0, y)
    y += canvas.height
  })
  return merged
}

/**
 * 将长图按固定高度切分为多张
 */
export function sliceCanvas(canvas, chunkPx) {
  const chunks = []
  const total = canvas.height
  const count = Math.max(1, Math.ceil(total / chunkPx))
  for (let i = 0; i < count; i += 1) {
    const height = Math.min(chunkPx, total - i * chunkPx)
    const chunk = document.createElement('canvas')
    chunk.width = canvas.width
    chunk.height = height
    const ctx = chunk.getContext('2d')
    ctx.fillStyle = '#f6f1e8'
    ctx.fillRect(0, 0, canvas.width, height)
    ctx.drawImage(canvas, 0, i * chunkPx, canvas.width, height, 0, 0, canvas.width, height)
    chunks.push(chunk)
  }
  return chunks
}

/**
 * 导出单件商品，返回 [{ name, blob }]
 */
export async function exportProduct(
  product,
  { mode = 'sections', chunkCssPx = 1500, format = 'jpeg', includeFull = false } = {},
  onMessage = () => {},
) {
  const stage = document.querySelector('[data-export-stage]')
  if (!stage) throw new Error('导出舞台未就绪')

  const canvases = await captureSections(stage, onMessage)
  const ext = format === 'png' ? 'png' : 'jpg'
  const files = []

  if (mode === 'sections') {
    for (let i = 0; i < canvases.length; i += 1) {
      const { key, canvas } = canvases[i]
      const name = `${pad(i + 1)}-${SECTION_NAMES[key] || key}.${ext}`
      onMessage(`正在导出 ${name}`)
      files.push({ name, blob: await canvasToBlob(canvas, format) })
    }
    return files
  }

  onMessage('正在合并长图')
  const merged = mergeCanvases(canvases)
  const chunkPx = chunkCssPx * SCALE
  const chunks = sliceCanvas(merged, chunkPx)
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
