export function timeSeries(days: number, min: number, max: number) {
  const data: [number, number][] = [];
  const now = Date.now();

  for (let i = days; i >= 0; i--) {
    data.push([
      now - i * 86400000,
      Math.floor(Math.random() * (max - min + 1)) + min,
    ]);
  }

  return data;
}
