<script setup>
import SectionHeader from './SectionHeader.vue'
import PhotoFrame from './PhotoFrame.vue'

const props = defineProps({
  product: { type: Object, required: true },
})

function stepPhoto(step) {
  if (step.photo) return step.photo
  const folder = props.product.craft.folder
  return `/设备与工艺过程照片/${encodeURIComponent(folder)}/${step.key}.jpg`
}
</script>

<template>
  <section class="craft-section" data-section="craft">
    <SectionHeader
      overline="The Process"
      title="工艺流程"
      :intro="product.craft.intro"
    />
    <div class="params">
      <div v-for="p in product.craft.params" :key="p.label" class="param">
        <span class="p-label">{{ p.label }}</span>
        <span class="p-value">{{ p.value }}</span>
      </div>
    </div>
    <div class="steps">
      <div v-for="(step, i) in product.craft.steps" :key="step.key" class="step">
        <div class="rail">
          <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
          <span v-if="i < product.craft.steps.length - 1" class="line"></span>
        </div>
        <div class="body">
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-desc">{{ step.desc }}</p>
          <PhotoFrame
            class="step-photo"
            :src="stepPhoto(step)"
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
  background: #efe7d8;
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
