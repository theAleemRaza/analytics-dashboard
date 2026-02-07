<template>
  <div class="main-content">
    <div class="flex justify-content-between align-items-center mb-3">
      <h1 class="page-title">Analytics</h1>

      <Button
        icon="pi pi-refresh"
        label="Refresh Dashboard"
        variant="outlined"
        :loading="loading"
        @click="refreshAll"
      />
    </div>
    <div class="mb-3">
      <Dropdown
        v-model="timeRange"
        :options="timeRangeOptions"
        optionLabel="label"
        optionValue="value"
      >
        <template #value>
          <span class="text-black-alpha-90 mr-2">Time Range:</span>
          <span
            v-if="timeRange"
            style="
              background: #f7fbf4 !important;
              color: #4b772f !important;
              padding: 0 5px;
            "
            >Last {{ timeRange }} days</span
          >
        </template>
      </Dropdown>
    </div>

    <div class="dashboard-content">
      <div
        v-if="loading"
        class="absolute bottom-0 left-0 w-full h-full z-5"
        style="background-color: var(--surface-hover)"
      >
        <div
          class="flex flex-column justify-content-center align-items-center h-full"
        >
          <ProgressSpinner
            style="width: 50px; height: 50px"
            stroke-width="8"
            animation-duration=".8s"
            aria-label="Custom ProgressSpinner"
          />
          <h4>loading...</h4>
        </div>
      </div>

      <div v-else class="grid">
        <div class="col-12 lg:col-3 sm:col-6">
          <UsersStats :refreshKey="refreshKey" :timeRange="timeRange" />
        </div>

        <div class="col-12 lg:col-9 sm:col-6">
          <UniqueLoginsChart :refreshKey="refreshKey" :timeRange="timeRange" />
        </div>

        <div class="col-12 lg:col-6 sm:col-12">
          <QuiresExecutedChart
            :refreshKey="refreshKey"
            :timeRange="timeRange"
          />
        </div>

        <div class="col-12 lg:col-6 sm:col-12">
          <QueriesBySourceChart
            :refreshKey="refreshKey"
            :timeRange="timeRange"
          />
        </div>

        <div class="col-12 lg:col-12">
          <ResponseTimeChartWorkflow
            :refreshKey="refreshKey"
            :timeRange="timeRange"
          />
        </div>

        <div class="col-12 lg:col-6 sm:col-12">
          <FirewallApiChart :refreshKey="refreshKey" :timeRange="timeRange" />
        </div>

        <div class="col-12 lg:col-6 sm:col-12">
          <ResponseTimeChartFirewall
            :refreshKey="refreshKey"
            :timeRange="timeRange"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import Dropdown from "primevue/dropdown";
import ProgressSpinner from "primevue/progressspinner";
import UsersStats from "../components/charts/UsersStats.vue";
import UniqueLoginsChart from "../components/charts/UniqueLoginsChart.vue";
import { useDashboardRefresh } from "../composables/useDashboardRefresh";
import QuiresExecutedChart from "../components/charts/QuiresExecutedChart.vue";
import QueriesBySourceChart from "../components/charts/QueriesBySourceChart.vue";
import ResponseTimeChartWorkflow from "../components/charts/ResponseTimeChartWorkflow.vue";
import FirewallApiChart from "../components/charts/FirewallApiChart.vue";
import ResponseTimeChartFirewall from "../components/charts/ResponseTimeChartFirewall.vue";
const { refreshKey, refreshAll, loading } = useDashboardRefresh();
const timeRange = ref(90);

const timeRangeOptions = [
  { label: "Last 30 days", value: 30 },
  { label: "Last 60 days", value: 60 },
  { label: "Last 90 days", value: 90 },
];
</script>
