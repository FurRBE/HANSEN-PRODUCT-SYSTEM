<script setup>
import { computed, ref, watch } from 'vue'
import { blobUrls, ensureBlobUrl, removeImage, uploadImage } from '@/store/useStore'

const props = defineProps({
  modelValue: { type: [String, Object], default: '' },
  label: { type: String, default: '上传图片' },
  height: { type: Number, default: 140 },
})

const emit = defineEmits(['update:modelValue'])
const busy = ref(false)
const failed = ref(false)
const inputRef = ref(null)

const preview = computed(() => {
  const value = props.modelValue
  if (!value) return ''
  if (typeof value === 'string') return value
  if (value.type === 'blob') return blobUrls[value.id] || ''
  return ''
})

const refId = computed(() =>
  props.modelValue && typeof props.modelValue === 'object'
    ? props.modelValue.id
    : null,
)

watch(
  () => props.modelValue,
  () => {
    failed.value = false
  },
  { immediate: true },
)

// 图片引用变化时实时加载对应的对象 URL（上传、更换后无需刷新即可预览）
watch(
  refId,
  (id) => {
    if (id) ensureBlobUrl(id)
  },
  { immediate: true },
)

async function onFile(event) {
  const file = event.target.files?.[0]
  if (!file || busy.value) return
  busy.value = true
  try {
    const oldRef = refId.value ? props.modelValue : null
    const ref = await uploadImage(file)
    emit('update:modelValue', ref)
    if (oldRef) await removeImage(oldRef)
  } finally {
    busy.value = false
    event.target.value = ''
  }
}

function remove() {
  if (refId.value) removeImage(props.modelValue)
  emit('update:modelValue', '')
}

function choose() {
  inputRef.value?.click()
}
</script>

<template>
  <div class="image-upload">
    <div v-if="preview && !failed" class="preview" :style="{ height: height + 'px' }">
      <img :src="preview" alt="预览" @error="failed = true" />
      <div class="actions">
        <button type="button" @click="choose">更换</button>
        <button type="button" class="danger" @click="remove">移除</button>
      </div>
    </div>
    <button
      v-else
      type="button"
      class="empty"
      :style="{ height: height + 'px' }"
      @click="choose"
    >
      <span class="plus">＋</span>
      <span class="hint">{{ busy ? '上传中…' : label }}</span>
    </button>
    <input ref="inputRef" type="file" accept="image/*" hidden @change="onFile" />
  </div>
</template>

<style scoped>
.preview {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: 14px;
  background: var(--panel-soft);
}

.preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.actions {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  gap: 10px;
  padding: 10px;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.45) 100%);
}

.actions button {
  flex: 1;
  padding: 8px 0;
  font-size: 13px;
  color: #ffffff;
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 999px;
  cursor: pointer;
}

.actions button.danger {
  background: rgba(140, 40, 40, 0.55);
}

.empty {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: var(--placeholder-text);
  background: var(--placeholder-bg);
  border: 2px dashed var(--placeholder-line);
  border-radius: 14px;
  cursor: pointer;
}

.plus {
  font-size: 30px;
  line-height: 1;
  color: var(--placeholder-mark);
}

.hint {
  margin-top: 10px;
  font-size: 13px;
  letter-spacing: 0.08em;
}
</style>
