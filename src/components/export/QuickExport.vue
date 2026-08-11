<script setup>
import { nextTick, ref } from 'vue'
import { saveAs } from 'file-saver'
import JSZip from 'jszip'
import ProductDetailLayout from '@/components/product/ProductDetailLayout.vue'
import { exportProduct } from './exportUtils'
import { setHideProcessInfo, store } from '@/store/useStore'

const props = defineProps({
  product: { type: Object, required: true },
})

const open = ref(false)
const busy = ref(false)
const progress = ref(0)
const status = ref('')
const mode = ref('sections')
const format = ref('jpeg')
const chunkCssPx = ref(1500)
const includeFull = ref(false)
const stageRef = ref(null)

async function run() {
  if (busy.value || !props.product) return
  busy.value = true
  progress.value = 0
  status.value = '正在排版…'
  try {
    await nextTick()
    const files = await exportProduct(
      props.product,
      {
        mode: mode.value,
        chunkCssPx: chunkCssPx.value,
        format: format.value,
        includeFull: includeFull.value,
      },
      (msg) => {
        status.value = msg
      },
      stageRef.value,
    )
    status.value = '正在打包压缩…'
    const zip = new JSZip()
    const folder = zip.folder(props.product.name)
    files.forEach((file) => folder.file(file.name, file.blob))
    const blob = await zip.generateAsync({ type: 'blob' })
    saveAs(blob, `${props.product.name}_详情组图.zip`)
    progress.value = 100
    status.value = '导出完成'
  } catch (error) {
    console.error(error)
    status.value = `导出失败：${error.message}`
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="quick-export">
    <div class="fab-group">
      <button
        type="button"
        class="fab hide-fab"
        :class="{ active: store.hideProcessInfo }"
        @click="setHideProcessInfo(!store.hideProcessInfo)"
      >
        {{ store.hideProcessInfo ? '显示工艺信息' : '隐藏工艺信息' }}
      </button>
      <button
        type="button"
        class="fab"
        :class="{ active: open }"
        @click="open = !open"
      >
        {{ open ? '收起' : '导出组图' }}
      </button>
    </div>

    <div v-if="open" class="panel">
      <h3>快速导出 · {{ product.name }}</h3>

      <div class="row">
        <span class="label">隐藏工艺信息</span>
        <label class="check">
          <input v-model="store.hideProcessInfo" type="checkbox" />
          隐藏工艺参数、步骤说明与具体设备信息
        </label>
      </div>

      <div class="row">
        <span class="label">导出模式</span>
        <div class="chips">
          <button
            type="button"
            class="chip"
            :class="{ active: mode === 'sections' }"
            @click="mode = 'sections'"
          >
            按板块
          </button>
          <button
            type="button"
            class="chip"
            :class="{ active: mode === 'slice' }"
            @click="mode = 'slice'"
          >
            长图切分
          </button>
        </div>
      </div>

      <template v-if="mode === 'slice'">
        <div class="row">
          <span class="label">切分高度</span>
          <div class="chips">
            <button
              v-for="h in [1500, 2000, 3000]"
              :key="h"
              type="button"
              class="chip"
              :class="{ active: chunkCssPx === h }"
              @click="chunkCssPx = h"
            >
              {{ h }}px
            </button>
          </div>
        </div>
        <label class="check">
          <input v-model="includeFull" type="checkbox" />
          同时包含完整整图
        </label>
      </template>

      <div class="row">
        <span class="label">图片格式</span>
        <div class="chips">
          <button
            type="button"
            class="chip"
            :class="{ active: format === 'jpeg' }"
            @click="format = 'jpeg'"
          >
            JPG
          </button>
          <button
            type="button"
            class="chip"
            :class="{ active: format === 'png' }"
            @click="format = 'png'"
          >
            PNG
          </button>
        </div>
      </div>

      <button type="button" class="run" :disabled="busy" @click="run">
        {{ busy ? '导出中…' : '开始导出' }}
      </button>

      <div v-if="busy || progress" class="progress-wrap">
        <div class="bar">
          <div class="fill" :style="{ width: progress + '%' }"></div>
        </div>
        <p class="status">{{ status }}</p>
      </div>
    </div>

    <div
      v-if="open"
      ref="stageRef"
      class="export-stage"
      data-export-stage
      aria-hidden="true"
    >
      <ProductDetailLayout :product="product" />
    </div>
  </div>
</template>

<style scoped>
.fab-group {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

.fab {
  padding: 14px 26px;
  font-size: 15px;
  letter-spacing: 0.06em;
  color: #ffffff;
  background: var(--ink);
  border: none;
  border-radius: 999px;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
  cursor: pointer;
}

.fab.active {
  background: var(--accent);
}

.hide-fab {
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--ink);
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.16);
}

.hide-fab.active {
  color: #ffffff;
  background: var(--accent);
  border-color: var(--accent);
}

.panel {
  position: fixed;
  right: 28px;
  bottom: 148px;
  z-index: 30;
  width: 330px;
  max-height: calc(100vh - 130px);
  overflow-y: auto;
  padding: 24px 26px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 18px;
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.16);
}

.panel h3 {
  margin: 0 0 18px;
  font-size: 15px;
  letter-spacing: 0.04em;
}

.row {
  margin-bottom: 16px;
}

.label {
  display: block;
  margin-bottom: 10px;
  font-size: 12px;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  padding: 8px 14px;
  font-size: 13px;
  color: var(--ink-soft);
  background: var(--chip-bg);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  cursor: pointer;
}

.chip.active {
  color: #ffffff;
  background: var(--accent);
  border-color: var(--accent);
}

.check {
  display: flex;
  align-items: center;
  margin: -4px 0 16px;
  font-size: 13px;
  color: var(--muted);
}

.check input {
  margin-right: 8px;
}

.run {
  width: 100%;
  padding: 13px 0;
  font-size: 14px;
  color: #ffffff;
  background: var(--ink);
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.run:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.progress-wrap {
  margin-top: 16px;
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
  margin: 10px 0 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--ink-soft);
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
