<script lang="ts" setup>
const { variant = 'primitive' } = defineProps<{ variant?: 'primitive' | 'semantic' }>()
</script>

<template>
  <span class="app-badge" :class="`app-badge--${variant}`">
    <slot />
  </span>
</template>

<style scoped lang="scss">
.app-badge {
  width: 13px; /* template geometry */
  height: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: var(--app-radius-xs);
  font-family: var(--app-font-mono);
  font-size: var(--app-text-2xs);
  font-weight: var(--app-weight-bold);

  &--primitive {
    background: var(--app-warning-soft);
    color: var(--app-warning);
  }

  &--semantic {
    background: var(--app-accent-soft);
    color: var(--app-accent);
  }
}
</style>
