<template>
  <Card>
    <template #header>
      <div class="card-header flex justify-content-between items-center">
        <h3>Users</h3>
        <Button
          icon="pi pi-refresh"
          title="Refresh"
          text
          class="refresh-btn p-button-contrast"
          :loading="loading"
          @click="execute"
        />
      </div>
    </template>

    <template #content>
      <div v-if="loading" class="flex justify-content-center items-center h-24">
        Loading...
      </div>
      <div v-else class="stats-grid">
        <div class="stat-item total">
          <div class="stat-label">Total Users</div>
          <div class="stat-value">{{ data?.total }}</div>
        </div>
        <div class="stat-item active">
          <div class="stat-label">Active</div>
          <div class="stat-value">{{ data?.active }}</div>
        </div>
        <div class="stat-item inactive mb-4">
          <div class="stat-label">Inactive</div>
          <div class="stat-value">{{ data?.inactive }}</div>
        </div>
      </div>
    </template>
  </Card>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { useUsersStats } from "../../composables/chats/useUsersStats";

const props = defineProps<{ refreshKey: number; timeRange: number }>();

const { data, loading, execute } = useUsersStats();

watch(() => props.timeRange, execute);
watch(() => props.refreshKey, execute, { immediate: true });
</script>
