<script lang="ts" setup>
import { AppBadge } from '@shared/ui'
import type { TreeRow } from '../model/treeModel'

const { row, selected } = defineProps<{ row: TreeRow; selected: boolean }>()

const emit = defineEmits<{ select: [id: string] }>()
</script>

<template>
  <button
    class="token-row"
    :class="{ 'is-selected': selected }"
    type="button"
    :aria-current="selected ? 'true' : undefined"
    @click="emit('select', row.id)"
  >
    <span class="token-visual">
      <span
        v-if="row.visual.kind === 'color'"
        class="swatch"
        :style="{ background: row.visual.hex }"
      />
      <span
        v-else-if="row.visual.kind === 'spacing'"
        class="spacing-visual"
        :style="{ width: `${Math.min(row.visual.width, 14)}px` }"
      />
      <span
        v-else-if="row.visual.kind === 'radius'"
        class="radius-visual"
        :style="{ borderRadius: `${row.visual.radius}px` }"
      />
      <span
        v-else-if="row.visual.kind === 'shadow'"
        class="shadow-visual"
        :class="row.visual.tone"
      />
      <span v-else class="type-visual">{{ row.visual.value }}</span>
    </span>

    <span class="token-name">{{ row.name }}</span>
    <AppBadge :variant="row.isSemantic ? 'semantic' : 'primitive'">
      {{ row.isSemantic ? 'S' : 'P' }}
    </AppBadge>
    <span class="token-meta">{{ row.meta }}</span>
  </button>
</template>
