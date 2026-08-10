<script setup>
import { computed, reactive, ref, toRaw } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ImageUpload from '@/components/common/ImageUpload.vue'
import { createEmptyProduct, saveProduct, store } from '@/store/useStore'

const route = useRoute()
const router = useRouter()
const isEdit = computed(() => Boolean(route.params.id))
const error = ref('')

const form = reactive(createEmptyProduct())

if (isEdit.value) {
  const source = store.products.find((item) => item.id === route.params.id)
  // 注意：store 中的对象是响应式代理，不能直接 structuredClone，需先 toRaw 解包
  if (source) Object.assign(form, structuredClone(toRaw(source)))
}

const categoryOptions = computed(() =>
  store.categories.map((item) => ({
    id: item.id,
    label: `${item.productType} · ${item.ipSeries}`,
  })),
)

function save() {
  if (!form.categoryId) {
    error.value = '请选择所属种类'
    return
  }
  if (!form.name.trim()) {
    error.value = '请填写产品名称'
    return
  }
  saveProduct(form)
  router.push('/products')
}
</script>

<template>
  <div class="page">
    <div class="page-head">
      <router-link to="/products">← 返回产品列表</router-link>
      <h1>{{ isEdit ? '编辑产品' : '新增产品' }}</h1>
    </div>

    <div class="form">
      <section class="card">
        <h2>基本信息</h2>
        <label class="field">
          <span>所属种类</span>
          <select v-model="form.categoryId">
            <option v-for="item in categoryOptions" :key="item.id" :value="item.id">
              {{ item.label }}
            </option>
          </select>
          <p class="hint">
            种类决定详情页的模块与内容；同一种类下的商品只区分主图、名称、副标题。
          </p>
        </label>
        <label class="field">
          <span>产品名称</span>
          <input v-model="form.name" placeholder="如：马克杯 · 加油！" />
        </label>
        <label class="field">
          <span>产品副标题</span>
          <input v-model="form.subtitle" placeholder="一句话卖点，显示在封面下方" />
        </label>
        <label class="field">
          <span>商品介绍（可选，覆盖种类默认介绍）</span>
          <textarea v-model="form.desc" rows="3"></textarea>
        </label>
      </section>

      <section class="card">
        <h2>商品主图</h2>
        <ImageUpload v-model="form.image" label="上传商品主图" :height="320" />
        <p class="hint">建议使用竖构图、清晰的主图，导出时作为详情页封面。</p>
      </section>

      <div class="actions">
        <button type="button" class="btn primary" @click="save">保存产品</button>
        <button type="button" class="btn" @click="router.push('/products')">
          取消
        </button>
        <span v-if="error" class="error">{{ error }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 860px;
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

.card h2 {
  margin: 0 0 22px;
  font-size: 17px;
  letter-spacing: 0.06em;
}

.field {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

.field > span {
  margin-bottom: 8px;
  font-size: 13px;
  color: var(--muted);
}

.field input,
.field select,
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
.field select:focus,
.field textarea:focus {
  border-color: var(--accent-soft);
}

.hint {
  margin: 8px 0 0;
  font-size: 12px;
  line-height: 1.7;
  color: var(--placeholder-text);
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
