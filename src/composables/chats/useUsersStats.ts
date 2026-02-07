import { useAsyncState } from "../useAsyncState";

export type UsersStats = {
  total: number;
  active: number;
  inactive: number;
};

export function useUsersStats() {
  return useAsyncState<UsersStats>(async () => {
    await new Promise((r) => setTimeout(r, 500));
    const total = Math.floor(Math.random() * 151) + 50;
    const active = Math.floor(Math.random() * (total + 1));
    const inactive = total - active;
    return { total, active, inactive };
  });
}
