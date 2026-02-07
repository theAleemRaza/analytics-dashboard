<template>
  <Card>
    <template #header>
      <div class="card-header">
        <h3>Avg. Response Time - Firewall</h3>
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
        <div v-if="!loading" class="stat-value">{{ avgFormatted }}</div>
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
import { useResponseTimeFirewall } from "../../composables/chats/useResponseTimeFirewall";

const props = defineProps<{ refreshKey: number; timeRange: number }>();

const { data, loading, error, execute } = useResponseTimeFirewall(
  props.timeRange,
);

const averageResponseTime = computed(() => {
  const series = data.value?.series?.[0];
  if (!series || !("data" in series)) return 0;

  const values = series.data as [number, number][];
  if (!values.length) return 0;

  const totalSeconds = values.reduce((sum, [, value]) => sum + value, 0);

  return totalSeconds / values.length;
});

const avgFormatted = computed(() =>
  averageResponseTime.value ? `${averageResponseTime.value.toFixed(2)} s` : "—",
);
watch(() => props.timeRange, execute);
watch(() => props.refreshKey, execute, { immediate: true });
</script>
