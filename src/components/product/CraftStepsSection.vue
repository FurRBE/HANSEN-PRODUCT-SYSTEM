<script setup>
import { computed } from 'vue'
import SectionHeader from './SectionHeader.vue'
import PhotoFrame from './PhotoFrame.vue'
import { store } from '@/store/useStore'

const props = defineProps({
  module: { type: Object, required: true },
})

const hideParams = computed(
  () =>
    store.hideProcessInfo &&
    props.module.params.length > 0 &&
    props.module.params.every((param) => param.sensitive),
)
</script>

<template>
  <section class="craft-section" data-section="craft">
    <SectionHeader
      :overline="module.overline || 'The Process'"
      :title="module.title || '工艺流程'"
      :intro="module.intro || ''"
    />
    <div v-if="module.params.length > 0 && !hideParams" class="params">
      <div v-for="p in module.params" :key="p.id || p.label" class="param">
        <span class="p-label">{{ p.label }}</span>
        <span class="p-value">{{ p.value }}</span>
      </div>
    </div>
    <div class="steps">
      <div v-for="(step, i) in module.steps" :key="step.id || step.title" class="step">
        <div class="rail">
          <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
          <span v-if="i < module.steps.length - 1" class="line"></span>
        </div>
        <div class="body">
          <h3 class="step-title">{{ step.title }}</h3>
          <p v-if="!store.hideProcessInfo || !step.sensitiveDesc" class="step-desc">
            {{ step.desc }}
          </p>
          <PhotoFrame
            class="step-photo"
            :src="step.image"
            :height="380"
            :text="`${step.title} · 工艺照片待补充`"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.params {
  display: flex;
  margin: 30px 48px 0;
}

.param {
  flex: 1;
  margin-right: 24px;
  padding: 24px 28px;
  background: var(--panel);
  border-radius: 16px;
  text-align: center;
}

.param:last-child {
  margin-right: 0;
}

.p-label {
  display: block;
  font-size: 20px;
  letter-spacing: 0.18em;
  color: var(--muted);
}

.p-value {
  display: block;
  margin-top: 10px;
  font-family: var(--serif);
  font-size: 28px;
  letter-spacing: 0.04em;
  color: var(--ink);
}

.steps {
  margin: 40px 48px 0;
}

.step {
  display: flex;
  margin-bottom: 34px;
}

.rail {
  width: 90px;
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.num {
  font-family: var(--serif);
  font-style: italic;
  font-size: 42px;
  line-height: 1.1;
  color: var(--accent);
}

.line {
  margin-top: 14px;
  width: 1px;
  flex: 1;
  background: var(--hairline);
}

.body {
  flex: 1;
  margin-left: 28px;
  padding: 36px;
  background: var(--card);
  border: 1px solid var(--hairline);
  border-radius: 20px;
}

.step-title {
  font-size: 31px;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.step-desc {
  margin-top: 14px;
  font-size: 24px;
  line-height: 1.75;
  color: var(--ink-soft);
}

.step-photo {
  margin-top: 30px;
}
</style>
