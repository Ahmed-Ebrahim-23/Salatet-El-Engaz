function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function toLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = padTwo(date.getMonth() + 1);
  const day = padTwo(date.getDate());
  return `${year}-${month}-${day}`;
}
