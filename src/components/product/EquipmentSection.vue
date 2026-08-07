<script setup>
import SectionHeader from './SectionHeader.vue'
import PhotoFrame from './PhotoFrame.vue'
import { consumables, equipment } from '@/data/craft'

function devicePhoto(key) {
  return `/设备与工艺过程照片/设备图/${key}.jpg`
}

const devices = [
  { ...equipment.printer, photo: devicePhoto('printer') },
  { ...equipment.press, photo: devicePhoto('press') },
]
</script>

<template>
  <section class="equipment-section" data-section="equipment">
    <SectionHeader
      overline="Equipment"
      title="设备与耗材"
      intro="每一件作品，都由专业打印与烫印设备完成，全程可控、稳定复现。"
    />
    <div class="device-cards">
      <div v-for="device in devices" :key="device.name" class="device-card">
        <span class="d-label">{{ device.label }}</span>
        <h3 class="d-name">{{ device.name }}</h3>
        <p class="d-note">{{ device.note }}</p>
        <PhotoFrame
          class="d-photo"
          :src="device.photo"
          :height="230"
          :text="`${device.label} · 设备照片待补充`"
        />
        <div class="chips">
          <span v-for="item in device.items" :key="item" class="chip">
            {{ item }}
          </span>
        </div>
      </div>
    </div>
    <div class="consumables">
      <span class="c-label">辅材耗材</span>
      <div class="chips">
        <span v-for="item in consumables" :key="item" class="chip">
          {{ item }}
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
  background: #faf7f0;
}

.consumables {
  margin: 30px 48px 0;
  padding: 28px 32px;
  background: #efe7d8;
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
  background: #ffffff;
}
</style>
