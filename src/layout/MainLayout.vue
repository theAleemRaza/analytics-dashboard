<template>
  <div class="layout">
    <AppSidebar v-model:collapsed="sidebarCollapsed" />
    <main
      class="content"
      :style="{
        marginLeft: sidebarCollapsed ? '76px' : '240px',
        width: sidebarCollapsed ? 'calc(100% - 76px)' : 'calc(100% - 240px)',
      }"
    >
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import AppSidebar from "./AppSidebar.vue";
import { ref } from "vue";

const sidebarCollapsed = ref(false);
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  overflow: hidden;
  background: #f5f5f5;
}

.content {
  padding: 24px;
  min-height: 100vh;
  overflow-y: auto;
  transition:
    margin-left 0.25s ease,
    width 0.25s ease;
  box-sizing: border-box;
  background-color: white;
}
@media (max-width: 768px) {
  .content {
    margin-left: 76px !important;
    width: calc(100% - 76px) !important;
  }
}
</style>
