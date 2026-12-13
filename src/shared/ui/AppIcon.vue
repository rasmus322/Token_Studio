<script lang="ts" setup>
import type { IconName } from './model/iconNames'

const { name, size = 16 } = defineProps<{ name: IconName; size?: number }>()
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
