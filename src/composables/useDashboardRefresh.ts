import { ref } from "vue";

export function useDashboardRefresh() {
  const refreshKey = ref(0);
  const loading = ref(false);

  async function refreshAll() {
    loading.value = true;
    refreshKey.value++;
    await new Promise((resolve) => setTimeout(resolve, 800));
    loading.value = false;
  }

  return {
    refreshKey,
    loading,
    refreshAll,
  };
}
