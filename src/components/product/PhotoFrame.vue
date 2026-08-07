<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  src: { type: String, default: '' },
  height: { type: Number, default: 400 },
  text: { type: String, default: '工艺照片待补充' },
})

const failed = ref(false)

watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
</script>

<template>
  <div class="photo-frame" :style="{ height: height + 'px' }">
    <img v-if="src && !failed" :src="src" :alt="text" @error="failed = true" />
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
  background: #efe8db;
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
  border: 2px dashed #d8cebb;
  border-radius: 16px;
  background: #f1ebe0;
}

.mark {
  font-size: 44px;
  color: #b9ad97;
  line-height: 1;
}

.ph-text {
  margin-top: 18px;
  font-size: 22px;
  color: #a89d89;
  letter-spacing: 0.1em;
}
</style>
