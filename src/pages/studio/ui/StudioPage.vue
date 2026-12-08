<script setup lang="ts">
import { TopBar } from '@widgets/top-bar'
import StudioLayout from './StudioLayout.vue'
import { DOCUMENT_NAME } from '@shared/config/constants.ts'
</script>

<template>
  <StudioLayout>
    <template #topbar>
      <TopBar :document-name="DOCUMENT_NAME" />
    </template>
  </StudioLayout>
</template>

<style scoped></style>
