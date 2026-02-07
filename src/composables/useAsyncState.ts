import { ref } from "vue";

export function useAsyncState<T>(fetcher: () => Promise<T>) {
  const data = ref<T | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const execute = async () => {
    loading.value = true;
    error.value = null;
    try {
      data.value = await fetcher();
    } catch {
      error.value = "Failed to load data";
    } finally {
      loading.value = false;
    }
  };

  return { data, loading, error, execute };
}
