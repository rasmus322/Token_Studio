<script lang="ts" setup>
import { computed, ref } from 'vue'
import { AppIcon } from '@shared/ui'
import { defaultDocument, tokensToCssVars } from '@entities/token'
import PreviewCard from './PreviewCard.vue'
import PreviewButtons from './fixtures/PreviewButtons.vue'

type ViewPort = 'desktop' | 'tablet' | 'mobile'

const viewports: { id: ViewPort; label: string; icon: 'monitor' | 'tablet' | 'phone' }[] = [
  { id: 'desktop', label: 'Desktop viewport', icon: 'monitor' },
  { id: 'tablet', label: 'Tablet viewport', icon: 'tablet' },
  { id: 'mobile', label: 'Mobile viewport', icon: 'phone' },
]

const viewport = ref<ViewPort>('desktop')
const vars = computed(() => tokensToCssVars(defaultDocument))
</script>

<template>
  <div class="preview-toolbar">
    <span class="preview-title">Preview</span>
    <div class="viewport-group" role="group" aria-label="Preview viewport">
      <button
        v-for="item in viewports"
        :key="item.id"
        class="viewport-btn"
        :class="{ 'is-active': viewport === item.id }"
        type="button"
        :aria-label="item.label"
        :aria-pressed="viewport === item.id"
        @click="viewport = item.id"
      >
        <AppIcon :name="item.icon" :size="12" />
      </button>
    </div>
  </div>

  <div class="preview-scroll">
    <div class="preview-stage" :data-viewport="viewport">
      <div class="stage-head">
        <div>
          <div class="stage-kicker">Component preview</div>
          <h1 class="stage-title">Design system</h1>
          <p class="stage-sub">Every surface below is rendered from the tokens in this document.</p>
        </div>
        <div class="stage-badges">
          <span class="pill"><span class="status-dot" /> Light </span>
        </div>
      </div>

      <div class="preview-scope" :style="vars">
        <div class="preview-board">
          <PreviewCard title="Buttons" subtitle="Primary, secondary, ghost, danger · 3 sizes" wide>
            <PreviewButtons />
          </PreviewCard>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="./preview.scss"></style>
