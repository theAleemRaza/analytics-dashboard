<template>
  <Card>
    <template #header>
      <div class="card-header">
        <h3>Queries Executed in the Workflow</h3>
        <Button
          icon="pi pi-refresh"
          title="Refresh"
          text
          class="refresh-btn p-button-contrast"
          :loading="loading"
          @click="execute"
        />
      </div>
      <div class="stat-item active">
        <div v-if="!loading" class="stat-value">{{ total }}k</div>
      </div>
    </template>
    <template #content>
      <div
        v-if="loading"
        class="flex flex-column justify-content-center align-items-center h-full"
      >
        <h4>loading...</h4>
      </div>

      <Message v-else-if="error" severity="error">{{ error }}</Message>
      <charts v-else :options="data!" />
    </template>
  </Card>
</template>

<script setup lang="ts">
import { watch, computed } from "vue";
import { QuiresExecuted } from "../../composables/chats/QuiresExecuted";

const props = defineProps<{ refreshKey: number; timeRange: number }>();

const { data, loading, error, execute } = QuiresExecuted(props.timeRange);
const total = computed(() => {
  const series = data.value?.series?.[0];

  if (!series || !("data" in series)) return 0;

  return (series.data as [number, number][]).reduce(
    (sum, [, value]) => sum + value,
    0,
  );
});
watch(() => props.timeRange, execute);
watch(() => props.refreshKey, execute, { immediate: true });
</script>
