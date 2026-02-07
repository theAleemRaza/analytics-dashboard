<template>
  <aside :class="['sidebar', { collapsed }]">
    <div class="sidebar-header">
      <div class="logo-container">
        <img src="/Logo.png" alt="Logo" class="logo" />
        <span v-if="!collapsed" class="logo-text">DataFlow</span>
      </div>
      <button class="collapse-btn" @click="toggle">
        <i :class="collapsed ? 'pi pi-angle-right' : 'pi pi-angle-left'"></i>
      </button>
    </div>

    <nav class="menu">
      <RouterLink
        v-for="item in menu"
        :key="item.path"
        :to="item.path"
        class="menu-item"
        active-class="active"
      >
        <i :class="item.icon"></i>
        <span v-if="!collapsed" class="label">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{ collapsed?: boolean }>();
const emit = defineEmits<{
  (e: "update:collapsed", value: boolean): void;
}>();

const collapsed = computed({
  get: () => props.collapsed ?? false,
  set: (val: boolean) => emit("update:collapsed", val),
});

const toggle = () => {
  collapsed.value = !collapsed.value;
};
const menu = [
  { label: "Analytics", path: "/analytics", icon: "pi pi-chart-bar" },
];
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 240px;
  background: white;
  display: flex;
  flex-direction: column;
  transition: width 0.25s ease;
  z-index: 1000;
  border-right: 1px solid #e9e9ea;
}

.sidebar.collapsed {
  width: 76px;
}

.sidebar-header {
  display: flex;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #e9e9ea;
  position: relative;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  width: 36px;
  height: 36px;
}

.logo-text {
  font-weight: 700;
  font-size: 20px;
}

.collapse-btn {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translate(50%, -50%);
  padding: 0;
  width: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e9e9ea;
  height: 28px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  transition: background 0.2s;
}

.collapse-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.menu {
  flex: 1;
  padding: 8px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  color: rgba(255, 255, 255, 0.75);
  text-decoration: none;
  transition:
    background 0.2s,
    color 0.2s;
}

.menu-item i {
  font-size: 18px;
  min-width: 24px;
  text-align: center;
}

.menu-item:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.menu-item.active {
  background: #f7fbf4;
  color: #4b772f;
}
.label {
  font-size: 16px;
  font-weight: 500;
}

.sidebar.collapsed .label,
.sidebar.collapsed .logo-text {
  display: none;
}

.sidebar.collapsed .menu-item i {
  margin: 0 auto;
}

@media (max-width: 768px) {
  .sidebar {
    width: 76px;
  }

  .sidebar .logo-text,
  .sidebar .label {
    display: none;
  }

  .sidebar .menu-item i {
    margin: 0 auto;
  }
}
</style>
