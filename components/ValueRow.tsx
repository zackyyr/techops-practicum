// components/ValueRow.tsx :
import { CopyButton } from "@/components/CopyButton";

export function ValueRow({
  label,
  value,
  mono = true,
  copy = true,
  copyValue,
}: {
  label: string;
  value: string;
  mono?: boolean;
  copy?: boolean;
  /** Nilai yang disalin jika berbeda dari teks yang ditampilkan. */
  copyValue?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="flex min-w-0 items-center gap-1">
        <span className={`min-w-0 break-words text-right text-sm ${mono ? "font-mono" : "font-medium"}`}>{value}</span>
        {copy ? <CopyButton value={copyValue ?? value} label={label} /> : <span className="size-8 shrink-0" />}
      </dd>
    </div>
  );
}
