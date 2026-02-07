<template>
  <Card>
    <template #header>
      <div class="card-header">
        <h3>Quries By Source</h3>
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
import { watch } from "vue";
import { useQueriesBySource } from "../../composables/chats/useQueriesBySource";
const props = defineProps<{ refreshKey: number; timeRange: number }>();
const { data, loading, error, execute } = useQueriesBySource();
watch(() => props.timeRange, execute);
watch(() => props.refreshKey, execute, { immediate: true });
</script>
