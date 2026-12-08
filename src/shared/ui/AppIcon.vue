<script lang="ts" setup>
import type { IconName } from './model/iconNames'

withDefaults(defineProps<{ name: IconName; size?: number }>(), { size: 16 })
</script>

<template>
  <svg class="app-icon" :width="size" :height="size" aria-hidden="true" focusable="false">
    <use :href="`#i-${name}`" />
  </svg>
</template>

<style scoped>
.app-icon {
  flex: none;
  display: block;
}
</style>
