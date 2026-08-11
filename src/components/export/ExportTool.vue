<script setup>
import { computed, nextTick, ref } from 'vue'
import { saveAs } from 'file-saver'
import JSZip from 'jszip'
import ProductDetailLayout from '@/components/product/ProductDetailLayout.vue'
import { store } from '@/store/useStore'
import { exportProduct } from './exportUtils'

const stageRef = ref(null)
const stageProduct = ref(null)

const selected = ref('all')
const mode = ref('sections')
const format = ref('jpeg')
const chunkCssPx = ref(1500)
const includeFull = ref(false)

const busy = ref(false)
const progress = ref(0)
const status = ref('')

const targets = computed(() => {
  if (selected.value === 'all') return store.products
  return store.products.filter((item) => item.id === selected.value)
})

async function runExport(forceAll = false) {
  if (busy.value) return
  busy.value = true
  progress.value = 0
  status.value = ''

  const list = forceAll ? store.products : targets.value
  const zip = new JSZip()
  let done = 0

  try {
    for (const product of list) {
      status.value = `正在排版：${product.name}`
      stageProduct.value = product
      await nextTick()
      await new Promise((resolve) => setTimeout(resolve, 80))

      const files = await exportProduct(
        product,
        {
          mode: mode.value,
          chunkCssPx: chunkCssPx.value,
          format: format.value,
          includeFull: includeFull.value,
        },
        (msg) => {
          status.value = `${product.name} · ${msg}`
        },
      )

      const folder = zip.folder(product.name)
      files.forEach((file) => folder.file(file.name, file.blob))
      done += 1
      progress.value = Math.round((done / list.length) * 100)
      await new Promise((resolve) => setTimeout(resolve, 60))
    }

    status.value = '正在打包压缩…'
    const blob = await zip.generateAsync({ type: 'blob' })
    const count = list.length > 1 ? `${list.length}件商品` : list[0].name
    saveAs(blob, `瀚森商品详情组图_${count}.zip`)
    status.value = `导出完成：${count}，请查看下载文件`
  } catch (error) {
    console.error(error)
    status.value = `导出失败：${error.message}`
  } finally {
    busy.value = false
    stageProduct.value = null
  }
}
</script>

<template>
  <div class="export-panel">
    <div class="field">
      <span class="label">选择商品</span>
      <div class="chips">
        <button
          class="chip"
          :class="{ active: selected === 'all' }"
          @click="selected = 'all'"
        >
          全部（{{ store.products.length }}件）
        </button>
        <button
          v-for="item in store.products"
          :key="item.id"
          class="chip"
          :class="{ active: selected === item.id }"
          @click="selected = item.id"
        >
          {{ item.name }}
        </button>
      </div>
    </div>

    <div class="field">
      <span class="label">导出模式</span>
      <div class="chips">
        <button
          class="chip"
          :class="{ active: mode === 'sections' }"
          @click="mode = 'sections'"
        >
          按板块导出
        </button>
        <button
          class="chip"
          :class="{ active: mode === 'slice' }"
          @click="mode = 'slice'"
        >
          长图等距切分
        </button>
      </div>
    </div>

    <div v-if="mode === 'slice'" class="field">
      <span class="label">切分高度</span>
      <div class="chips">
        <button
          v-for="h in [1500, 2000, 3000]"
          :key="h"
          class="chip"
          :class="{ active: chunkCssPx === h }"
          @click="chunkCssPx = h"
        >
          {{ h }}px
        </button>
      </div>
      <label class="check">
        <input v-model="includeFull" type="checkbox" />
        同时包含一张完整整图
      </label>
    </div>

    <div class="field">
      <span class="label">图片格式</span>
      <div class="chips">
        <button
          class="chip"
          :class="{ active: format === 'jpeg' }"
          @click="format = 'jpeg'"
        >
          JPG（推荐）
        </button>
        <button
          class="chip"
          :class="{ active: format === 'png' }"
          @click="format = 'png'"
        >
          PNG
        </button>
      </div>
    </div>

    <div class="field">
      <span class="label">隐藏工艺信息</span>
      <label class="check">
        <input v-model="store.hideProcessInfo" type="checkbox" />
        导出时隐藏工艺参数、步骤说明与具体设备信息
      </label>
    </div>

    <div class="actions">
      <button class="btn primary" :disabled="busy || store.products.length === 0" @click="runExport(false)">
        导出所选商品
      </button>
      <button class="btn" :disabled="busy || store.products.length === 0" @click="runExport(true)">
        导出全部（{{ store.products.length }}件）
      </button>
    </div>

    <div v-if="busy || progress > 0" class="progress-wrap">
      <div class="bar">
        <div class="fill" :style="{ width: progress + '%' }"></div>
      </div>
      <p class="status">{{ status }}</p>
    </div>

    <p class="tip">
      导出宽度 750px · 2 倍清晰度（1500px），按板块导出时每张图片对应页面一个板块，上传商城后台后自动衔接成完整详情。
    </p>
  </div>

  <div class="export-stage" ref="stageRef" data-export-stage aria-hidden="true">
    <ProductDetailLayout v-if="stageProduct" :product="stageProduct" />
  </div>
</template>

<style scoped>
.export-panel {
  padding: 40px 44px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 24px;
}

.field {
  margin-bottom: 30px;
}

.label {
  display: block;
  margin-bottom: 16px;
  font-size: 15px;
  letter-spacing: 0.18em;
  color: var(--muted);
}

.chips {
  display: flex;
  flex-wrap: wrap;
}

.chip {
  margin: 0 12px 12px 0;
  padding: 10px 18px;
  font-size: 14px;
  color: var(--ink-soft);
  background: var(--chip-bg);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s;
}

.chip.active {
  color: #ffffff;
  background: var(--accent);
  border-color: var(--accent);
}

.check {
  display: flex;
  align-items: center;
  margin-top: 14px;
  font-size: 14px;
  color: var(--muted);
}

.check input {
  margin-right: 8px;
}

.actions {
  display: flex;
}

.btn {
  margin-right: 14px;
  padding: 14px 30px;
  font-size: 15px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--ink);
  border-radius: 999px;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}

.btn.primary {
  color: #ffffff;
  background: var(--ink);
  border-color: var(--ink);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.progress-wrap {
  margin-top: 26px;
}

.bar {
  height: 6px;
  overflow: hidden;
  background: var(--panel-soft);
  border-radius: 999px;
}

.fill {
  height: 100%;
  background: var(--accent);
  transition: width 0.3s;
}

.status {
  margin-top: 12px;
  font-size: 14px;
  color: var(--ink-soft);
}

.tip {
  margin-top: 24px;
  padding-top: 22px;
  font-size: 13px;
  line-height: 1.8;
  color: var(--muted);
  border-top: 1px solid var(--hairline);
}

.export-stage {
  position: fixed;
  top: 0;
  left: -99999px;
  width: 750px;
  background: var(--paper);
  pointer-events: none;
  z-index: -1;
}
</style>
