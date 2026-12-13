// lib/format.ts :

/** Format angka bergaya Indonesia: 5000 -> "5.000". Tanpa Intl supaya hasil sama di semua runtime. */
export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const negative = value < 0;
  const [intPart, decPart] = Math.abs(value).toString().split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const body = decPart ? `${grouped},${decPart}` : grouped;
  return negative ? `-${body}` : body;
}

/** Mengisi token {{nama}}. Token yang tidak dikenal melempar error agar ketahuan saat build/test. */
export function fillTemplate(
  template: string,
  values: Readonly<Record<string, string>>,
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_match, key: string) => {
    const value = values[key];
    if (value === undefined) {
      throw new Error(`Token template tidak dikenal: ${key}`);
    }
    return value;
  });
}
