<script setup lang="ts"></script>

<template>
  <div class="app">
    <header class="topbar" aria-label="Toolbar">
      <slot name="topbar" />
    </header>

    <div class="workspace">
      <aside class="sidebar" aria-label="Tokens">
        <slot name="tree" />
      </aside>

      <main class="preview-pane" aria-label="Preview">
        <slot name="canvas" />
      </main>

      <aside class="inspector" aria-label="Inspector">
        <slot name="inspector" />
      </aside>
    </div>
  </div>
</template>
