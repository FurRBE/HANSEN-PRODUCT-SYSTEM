<script setup>
import { useImageSrc } from '@/store/useStore'

const props = defineProps({
  src: { type: [String, Object], default: '' },
})

const resolved = useImageSrc(() => props.src)
</script>

<template>
  <img v-if="resolved" :src="resolved" alt="" />
  <span v-else class="no-img">暂无图片</span>
</template>

<style scoped>
.no-img {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  color: var(--placeholder-text);
  background: var(--placeholder-bg);
}
</style>
