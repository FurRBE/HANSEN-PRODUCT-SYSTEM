<script setup>
import { computed } from 'vue'
import SectionHeader from './SectionHeader.vue'
import PhotoFrame from './PhotoFrame.vue'
import { store } from '@/store/useStore'

const props = defineProps({
  module: { type: Object, required: true },
})

function splitItems(text) {
  return String(text || '')
    .split(/[、，,]/)
    .map((item) => item.trim())
    .filter(Boolean)
}

const consumablesVisible = computed(() =>
  store.hideProcessInfo
    ? props.module.consumablesSafe || []
    : props.module.consumables || [],
)
</script>

<template>
  <section class="equipment-section" data-section="equipment">
    <SectionHeader
      :overline="module.overline || 'Equipment'"
      :title="module.title || '设备与耗材'"
      :intro="module.intro || ''"
    />
    <div class="device-cards">
      <div
        v-for="device in module.devices"
        :key="device.id || device.name"
        class="device-card"
      >
        <template v-if="store.hideProcessInfo">
          <span class="d-label">{{ device.label }}</span>
          <h3 class="d-name">{{ device.safeName || device.label }}</h3>
          <p v-if="device.safeNote" class="d-note">{{ device.safeNote }}</p>
          <div v-if="splitItems(device.safeItemsText).length" class="chips">
            <span
              v-for="item in splitItems(device.safeItemsText)"
              :key="item"
              class="chip"
            >
              {{ item }}
            </span>
          </div>
        </template>
        <template v-else>
          <span class="d-label">{{ device.label }}</span>
          <h3 class="d-name">{{ device.name }}</h3>
          <p class="d-note">{{ device.note }}</p>
          <PhotoFrame
            class="d-photo"
            :src="device.image"
            :height="230"
            :text="`${device.label} · 设备照片待补充`"
          />
          <div class="chips">
            <span v-for="item in splitItems(device.itemsText)" :key="item" class="chip">
              {{ item }}
            </span>
          </div>
        </template>
      </div>
    </div>
    <div v-if="consumablesVisible.length > 0" class="consumables">
      <span class="c-label">辅材耗材</span>
      <div class="chips">
        <span
          v-for="item in consumablesVisible"
          :key="item.id || item.value"
          class="chip"
        >
          {{ item.value }}
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.device-cards {
  display: flex;
  margin: 36px 48px 0;
}

.device-card {
  flex: 1;
  margin-right: 24px;
  padding: 34px 32px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 20px;
}

.device-card:last-child {
  margin-right: 0;
}

.d-label {
  font-family: var(--serif);
  font-size: 19px;
  letter-spacing: 0.26em;
  color: var(--accent);
  text-transform: uppercase;
}

.d-name {
  margin-top: 14px;
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.02em;
  line-height: 1.4;
}


.d-note {
  margin-top: 10px;
  font-size: 21px;
  color: var(--muted);
  line-height: 1.6;
}

.d-photo {
  margin-top: 26px;
}

.chips {
  margin-top: 22px;
}

.chip {
  display: inline-block;
  margin: 0 10px 10px 0;
  padding: 9px 18px;
  font-size: 20px;
  color: var(--ink-soft);
  border: 1px solid var(--hairline);
  border-radius: 999px;
  background: var(--chip-bg);
}

.consumables {
  margin: 30px 48px 0;
  padding: 28px 32px;
  background: var(--panel);
  border-radius: 16px;
}

.c-label {
  display: block;
  font-size: 20px;
  letter-spacing: 0.18em;
  color: var(--muted);
}

.consumables .chips {
  margin-top: 14px;
}

.consumables .chip {
  background: var(--card);
}
</style>
