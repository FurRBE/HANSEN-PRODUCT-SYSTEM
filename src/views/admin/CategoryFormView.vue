<script setup>
import { computed, reactive, ref, toRaw } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import RowsEditor from '@/components/common/RowsEditor.vue'
import { createEmptyCategory, saveCategory, store } from '@/store/useStore'

const route = useRoute()
const router = useRouter()
const isEdit = computed(() => Boolean(route.params.id))
const error = ref('')

const form = reactive(createEmptyCategory())

if (isEdit.value) {
  const source = store.categories.find((item) => item.id === route.params.id)
  // 注意：store 中的对象是响应式代理，不能直接 structuredClone，需先 toRaw 解包
  if (source) Object.assign(form, structuredClone(toRaw(source)))
}

const moduleOptions = [
  ['info', '商品信息'],
  ['features', '工艺亮点'],
  ['craft', '工艺流程'],
  ['equipment', '设备与耗材'],
  ['footer', '品牌页脚'],
]

function newRow(prefix) {
  return { id: `${prefix}-${Math.random().toString(36).slice(2, 8)}` }
}

function save() {
  if (!form.productType.trim() || !form.ipSeries.trim()) {
    error.value = '请填写商品类型与 IP 系列'
    return
  }
  const duplicate = store.categories.find(
    (item) =>
      item.id !== form.id &&
      item.productType.trim() === form.productType.trim() &&
      item.ipSeries.trim() === form.ipSeries.trim(),
  )
  if (duplicate) {
    error.value = `已存在同类型同系列的种类：${duplicate.productType} · ${duplicate.ipSeries}`
    return
  }
  saveCategory(form)
  router.push('/categories')
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <router-link to="/categories">← 返回种类列表</router-link>
      <h1>{{ isEdit ? '编辑产品种类' : '新增产品种类' }}</h1>
    </div>

    <div class="form">
      <section class="card">
        <h2>基本信息</h2>
        <div class="grid">
          <label class="field">
            <span>商品类型</span>
            <input v-model="form.productType" placeholder="如：马克杯" />
          </label>
          <label class="field">
            <span>IP 系列</span>
            <input v-model="form.ipSeries" placeholder="如：彩铅日常系列" />
          </label>
          <label class="field">
            <span>生产厂家名称</span>
            <input v-model="form.manufacturer" placeholder="如：瀚森工作室" />
          </label>
        </div>
        <p class="hint">商品类型与 IP 系列共同决定一个种类，二者组合不能重复。</p>
      </section>

      <section class="card">
        <h2>包含模块</h2>
        <div class="chips">
          <button
            v-for="[key, label] in moduleOptions"
            :key="key"
            type="button"
            class="chip"
            :class="{ active: form.modules[key].enabled }"
            @click="form.modules[key].enabled = !form.modules[key].enabled"
          >
            {{ label }}
          </button>
        </div>
        <p class="hint">关闭的模块不会出现在详情页与导出组图中。</p>
      </section>

      <section v-if="form.modules.info.enabled" class="card">
        <h2>商品信息模块</h2>
        <div class="grid">
          <label class="field">
            <span>模块标题</span>
            <input v-model="form.modules.info.title" />
          </label>
          <label class="field">
            <span>英文眉标</span>
            <input v-model="form.modules.info.overline" />
          </label>
        </div>
        <label class="field">
          <span>模块默认介绍（产品未单独填写介绍时显示）</span>
          <textarea v-model="form.modules.info.desc" rows="2"></textarea>
        </label>
        <h3>规格明细</h3>
        <RowsEditor
          :rows="form.modules.info.specs"
          :fields="[
            { key: 'label', label: '项目' },
            { key: 'value', label: '内容' },
          ]"
          add-label="添加规格"
          :add-factory="() => ({ ...newRow('spec'), label: '', value: '' })"
        />
      </section>

      <section v-if="form.modules.features.enabled" class="card">
        <h2>工艺亮点模块</h2>
        <div class="grid">
          <label class="field">
            <span>模块标题</span>
            <input v-model="form.modules.features.title" />
          </label>
          <label class="field">
            <span>英文眉标</span>
            <input v-model="form.modules.features.overline" />
          </label>
        </div>
        <h3>亮点条目</h3>
        <RowsEditor
          :rows="form.modules.features.items"
          :fields="[
            { key: 'title', label: '标题' },
            { key: 'desc', label: '说明' },
          ]"
          add-label="添加亮点"
          :add-factory="() => ({ ...newRow('feature'), title: '', desc: '' })"
        />
      </section>

      <section v-if="form.modules.craft.enabled" class="card">
        <h2>工艺流程模块</h2>
        <div class="grid">
          <label class="field">
            <span>模块标题</span>
            <input v-model="form.modules.craft.title" />
          </label>
          <label class="field">
            <span>英文眉标</span>
            <input v-model="form.modules.craft.overline" />
          </label>
        </div>
        <label class="field">
          <span>工艺简介</span>
          <textarea v-model="form.modules.craft.intro" rows="2"></textarea>
        </label>
        <h3>工艺参数</h3>
        <RowsEditor
          :rows="form.modules.craft.params"
          :fields="[
            { key: 'label', label: '参数名' },
            { key: 'value', label: '参数值' },
            { key: 'safeValue', label: '简化参数值（隐藏时显示）' },
          ]"
          add-label="添加参数"
          :add-factory="() => ({
            ...newRow('param'),
            label: '',
            value: '',
            safeValue: '',
          })"
        />
        <h3>工艺步骤</h3>
        <RowsEditor
          :rows="form.modules.craft.steps"
          :fields="[
            { key: 'title', label: '步骤名称' },
            { key: 'desc', label: '步骤说明', type: 'textarea' },
            { key: 'safeDesc', label: '简化说明（隐藏时显示）', type: 'textarea' },
            { key: 'image', label: '步骤图片', type: 'image', height: 200 },
          ]"
          add-label="添加步骤"
          :add-factory="() => ({
            ...newRow('step'),
            title: '',
            desc: '',
            safeDesc: '',
            image: '',
          })"
        />
      </section>

      <section v-if="form.modules.equipment.enabled" class="card">
        <h2>设备与耗材模块</h2>
        <div class="grid">
          <label class="field">
            <span>模块标题</span>
            <input v-model="form.modules.equipment.title" />
          </label>
          <label class="field">
            <span>英文眉标</span>
            <input v-model="form.modules.equipment.overline" />
          </label>
        </div>
        <label class="field">
          <span>模块介绍</span>
          <textarea v-model="form.modules.equipment.intro" rows="2"></textarea>
        </label>
        <h3>设备清单</h3>
        <RowsEditor
          :rows="form.modules.equipment.devices"
          :fields="[
            { key: 'label', label: '设备分类' },
            { key: 'name', label: '设备名称' },
            { key: 'note', label: '一句话说明' },
            { key: 'itemsText', label: '配套耗材（顿号分隔）' },
            { key: 'safeName', label: '简化设备名称（隐藏时显示）' },
            { key: 'safeNote', label: '简化说明（隐藏时显示）' },
            { key: 'safeItemsText', label: '简化耗材（隐藏时显示，顿号分隔）' },
            { key: 'image', label: '设备图片', type: 'image', height: 180 },
          ]"
          add-label="添加设备"
          :add-factory="() => ({
            ...newRow('device'),
            label: '',
            name: '',
            note: '',
            itemsText: '',
            safeName: '',
            safeNote: '',
            safeItemsText: '',
            image: '',
          })"
        />
        <h3>辅材耗材</h3>
        <RowsEditor
          :rows="form.modules.equipment.consumables"
          :fields="[{ key: 'value', label: '名称' }]"
          add-label="添加耗材"
          :add-factory="() => ({ ...newRow('consumable'), value: '' })"
        />
        <h3>简化辅材（隐藏工艺信息时显示）</h3>
        <RowsEditor
          :rows="form.modules.equipment.consumablesSafe"
          :fields="[{ key: 'value', label: '名称' }]"
          add-label="添加简化辅材"
          :add-factory="() => ({ ...newRow('safeConsumable'), value: '' })"
        />
      </section>

      <section v-if="form.modules.footer.enabled" class="card">
        <h2>品牌页脚模块</h2>
        <label class="field">
          <span>模块标题</span>
          <input v-model="form.modules.footer.title" />
        </label>
      </section>

      <div class="actions">
        <button type="button" class="btn primary" @click="save">保存种类</button>
        <button type="button" class="btn" @click="router.push('/categories')">
          取消
        </button>
        <span v-if="error" class="error">{{ error }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 48px 32px 96px;
}

.page-head a {
  font-size: 14px;
  color: var(--muted);
}

.page-head h1 {
  margin: 12px 0 28px;
  font-size: 28px;
  letter-spacing: 0.06em;
}

.card {
  margin-bottom: 24px;
  padding: 28px 32px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 18px;
}

.card > h2 {
  margin: 0 0 22px;
  font-size: 17px;
  letter-spacing: 0.06em;
}

.card > h3 {
  margin: 26px 0 14px;
  font-size: 14px;
  letter-spacing: 0.06em;
  color: var(--accent);
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px 20px;
}

.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
}

.grid .field {
  margin-bottom: 0;
}

.field > span {
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--muted);
}

.field input,
.field textarea {
  padding: 11px 14px;
  font-size: 14px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 10px;
  outline: none;
}

.field input:focus,
.field textarea:focus {
  border-color: var(--accent-soft);
}

.check {
  display: flex;
  align-items: center;
  margin: 4px 0 14px;
  font-size: 13px;
  color: var(--ink-soft);
  cursor: pointer;
}

.check input {
  margin-right: 8px;
}

.hint {
  margin: 10px 0 0;
  font-size: 12px;
  line-height: 1.7;
  color: var(--placeholder-text);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.chip {
  padding: 10px 20px;
  font-size: 14px;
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

.actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.btn {
  padding: 12px 28px;
  font-size: 14px;
  color: var(--ink);
  background: var(--card);
  border: 1px solid var(--ink);
  border-radius: 999px;
  cursor: pointer;
}

.btn.primary {
  color: #ffffff;
  background: var(--ink);
  border-color: var(--ink);
}

.error {
  font-size: 13px;
  color: #a03b3b;
}
</style>
