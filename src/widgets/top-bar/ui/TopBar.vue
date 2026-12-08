<script lang="ts" setup>
import { APP_NAME } from '@shared/config/constants'
import AppIcon from '@shared/ui/AppIcon.vue'

defineProps<{ documentName: string }>()
</script>

<template>
  <div class="brand">
    <div class="brand-mark" aria-hidden="true">
      <span></span><span></span><span></span><span></span>
    </div>
    <span class="brand-name"> {{ APP_NAME }} </span>
  </div>
  <div class="doc">
    <span class="doc-name"> {{ documentName }} </span>
    <span class="saved" role="status">
      <AppIcon name="check" :size="10" />
      Saved
    </span>
  </div>
</template>

<style scoped lang="scss">
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: none;
  min-width: 194px;
}

.brand-mark {
  width: 28px;
  height: 28px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  padding: 5px;
  border-radius: var(--app-radius-md);
  background: linear-gradient(135deg, var(--app-accent) 0%, #7c3aed 100%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 16%);

  span {
    border-radius: 1.5px;
    background: rgb(255 255 255 / 94%);

    &:nth-child(2) {
      opacity: 0.55;
    }
    &:nth-child(3) {
      opacity: 0.78;
    }
    &:nth-child(4) {
      opacity: 0.42;
    }
  }
}

.brand-name {
  font-weight: 650;
  font-size: var(--app-text-lg);
  letter-spacing: -0.015em;
  white-space: nowrap;
}

.doc {
  display: flex;
  align-items: center;
  gap: var(--app-space-2);
  min-width: 0;
  padding-left: 16px;
  border-left: 1px solid var(--app-border);
}

.doc-name {
  font-weight: 550;
  font-size: var(--app-text-md);
  color: var(--app-text-2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.saved {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex: none;
  padding: 3px 7px;
  border: 1px solid var(--app-success-border);
  border-radius: var(--app-radius-full);
  background: var(--app-success-soft);
  font-weight: 600;
  font-size: var(--app-text-2xs);
  color: var(--app-success);
  white-space: nowrap;
}
</style>
