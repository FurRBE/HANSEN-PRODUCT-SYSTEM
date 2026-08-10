<script setup>
import { onErrorCaptured, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const error = ref(null)

onErrorCaptured((err) => {
  error.value = err
  console.error('页面渲染出错：', err)
  return false
})

watch(
  () => route.fullPath,
  () => {
    error.value = null
  },
)
</script>

<template>
  <div v-if="error" class="error-boundary">
    <h2>页面出错了</h2>
    <p>{{ error.message }}</p>
    <button type="button" @click="location.reload()">重新载入页面</button>
  </div>
  <slot v-else />
</template>

<style scoped>
.error-boundary {
  max-width: 520px;
  margin: 80px auto;
  padding: 48px;
  text-align: center;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 20px;
}

.error-boundary h2 {
  margin: 0;
  font-size: 22px;
  letter-spacing: 0.06em;
}

.error-boundary p {
  margin: 16px 0 0;
  font-size: 14px;
  line-height: 1.8;
  color: var(--muted);
}

.error-boundary button {
  margin-top: 24px;
  padding: 12px 28px;
  font-size: 14px;
  color: #ffffff;
  background: var(--ink);
  border: none;
  border-radius: 999px;
  cursor: pointer;
}
</style>
