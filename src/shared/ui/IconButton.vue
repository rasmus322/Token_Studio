<script lang="ts" setup>
const { label, disabled = false } = defineProps<{ label: string; disabled?: boolean }>()

const emit = defineEmits<{ click: [] }>()
</script>

<template>
  <button
    class="icon-button"
    type="button"
    :aria-label="label"
    :title="label"
    :disabled="disabled"
    @click="emit('click')"
  >
    <slot />
  </button>
</template>

<style scoped lang="scss">
.icon-button {
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: var(--app-radius-xs);
  color: var(--app-text-3);
  transition:
    background 0.15s ease,
    color 0.15s ease;

  &:hover:not(:disabled) {
    background: var(--app-surface-hover);
    color: var(--app-text);
  }
  &:disabled {
    opacity: 0.45;
    cursor: default;
  }
}
</style>
