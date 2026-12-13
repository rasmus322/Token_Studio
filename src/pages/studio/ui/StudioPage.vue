<script setup lang="ts">
import { TopBar } from '@widgets/top-bar'
import { TokenTree } from '@widgets/token-tree/index.ts'
import { DOCUMENT_NAME } from '@shared/config/constants'

import StudioLayout from './StudioLayout.vue'
import { useStudioUI } from '../model/useStudioUI.ts'

const { selectedTokenId, selectToken } = useStudioUI()
</script>

<template>
  <StudioLayout>
    <template #topbar>
      <TopBar :document-name="DOCUMENT_NAME" />
    </template>

    <template #tree>
      <TokenTree :selected-id="selectedTokenId" @select="selectToken" />
    </template>
  </StudioLayout>
</template>

<style scoped></style>
