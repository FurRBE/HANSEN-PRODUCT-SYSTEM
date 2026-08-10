<script setup>
import { ref, watch } from 'vue'
import { useImageSrc } from '@/store/useStore'

const props = defineProps({
  src: { type: [String, Object], default: '' },
  height: { type: Number, default: 400 },
  text: { type: String, default: '工艺照片待补充' },
})

const failed = ref(false)
const resolved = useImageSrc(() => props.src)

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="photo-frame" :style="{ height: height + 'px' }">
    <img v-if="resolved && !failed" :src="resolved" :alt="text" @error="failed = true" />
    <div v-else class="placeholder">
      <span class="mark">＋</span>
      <span class="ph-text">{{ text }}</span>
    </div>
  </div>
</template>

<style scoped>
.photo-frame {
  width: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: var(--panel-soft);
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 2px dashed var(--placeholder-line);
  border-radius: 16px;
  background: var(--placeholder-bg);
}

.mark {
  font-size: 44px;
  color: var(--placeholder-mark);
  line-height: 1;
}

.ph-text {
  margin-top: 18px;
  font-size: 22px;
  color: var(--placeholder-text);
  letter-spacing: 0.1em;
}
</style>
