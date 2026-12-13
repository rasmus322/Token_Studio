<script lang="ts" setup>
import { computed, ref } from 'vue'
import { buildTree } from '../model/treeModel'
import TokenGroup from './TokenGroup.vue'

const { selectedId } = defineProps<{ selectedId: string | null }>()

const emit = defineEmits<{ select: [id: string] }>()

const groups = computed(() => buildTree())
const collapsed = ref<Set<string>>(new Set())

const toggle = (id: string): void => {
  const next = new Set(collapsed.value)

  if (next.has(id)) {
    next.delete(id)
  } else {
    next.add(id)
  }

  collapsed.value = next
}
</script>

<template>
  <div class="token-tree">
    <TokenGroup
      v-for="group in groups"
      :key="group.id"
      :group="group"
      :collapsed="collapsed.has(group.id)"
      :selected-id="selectedId"
      @toggle="toggle"
      @select="emit('select', $event)"
    />
  </div>
</template>

<style lang="scss" src="./token-tree.scss"></style>
