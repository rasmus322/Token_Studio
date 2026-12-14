<script setup lang="ts">
import { DOCUMENT_NAME } from '@shared/config/constants'
import { TopBar } from '@widgets/top-bar'
import { TokenTree } from '@widgets/token-tree'
import { PreviewCanvas } from '@widgets/preview-canvas'

import StudioLayout from './StudioLayout.vue'
import { useStudioUi } from '../model/useStudioUi'

const { selectedTokenId, selectToken } = useStudioUi()
</script>

<template>
  <StudioLayout>
    <template #topbar>
      <TopBar :document-name="DOCUMENT_NAME" />
    </template>

    <template #tree>
      <TokenTree :selected-id="selectedTokenId" @select="selectToken" />
    </template>

    <template #canvas>
      <PreviewCanvas />
    </template>
  </StudioLayout>
</template>
