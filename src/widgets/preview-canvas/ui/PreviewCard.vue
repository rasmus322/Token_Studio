<script lang="ts" setup>
const {
  title,
  subtitle,
  wide = false,
  flush = false,
} = defineProps<{
  title: string
  subtitle?: string
  wide?: boolean
  flush?: boolean
}>()
</script>

<template>
  <section class="preview-card" :class="{ 'span-2': wide, 'is-flush': flush }">
    <div class="card-head">
      <h2 class="card-title">{{ title }}</h2>
      <p v-if="subtitle" class="card-sub">{{ subtitle }}</p>
    </div>

    <slot />
  </section>
</template>
