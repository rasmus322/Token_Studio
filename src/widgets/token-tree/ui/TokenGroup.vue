<script lang="ts" setup>
import { AppIcon, IconButton } from '@shared/ui'
import type { TreeGroup } from '../model/treeModel'
import TokenRow from './TokenRow.vue'

const { group, collapsed, selectedId } = defineProps<{
  group: TreeGroup
  collapsed: boolean
  selectedId: string | null
}>()

const emit = defineEmits<{ toggle: [id: string]; select: [id: string] }>()
</script>

<template>
  <section class="tree-group">
    <div class="tree-group-header">
      <IconButton
        :label="`${collapsed ? 'Expand' : 'Collapse'} ${group.title}`"
        :aria-expanded="!collapsed"
        @click="emit('toggle', group.id)"
      >
        <AppIcon
          name="chevron-down"
          :size="10"
          class="tree-chevron"
          :class="{ 'is-collapsed': collapsed }"
        />
      </IconButton>

      <span v-if="group.mark.kind === 'icon'" class="group-mark" :class="`group-mark--${group.id}`">
        <AppIcon :name="group.mark.name" :size="11" />
      </span>
      <span v-else class="group-mark group-mark--typography">{{ group.mark.value }}</span>

      <span class="group-title">{{ group.title }}</span>
      <span class="group-count">{{ group.rows.length }}</span>
    </div>

    <ul v-if="!collapsed" class="tree-items">
      <li v-for="row in group.rows" :key="row.id">
        <TokenRow :row="row" :selected="row.id === selectedId" @select="emit('select', $event)" />
      </li>
    </ul>
  </section>
</template>
