// components/SessionPanel.tsx :
import { SESSION_NOTE, SESSION_PHASES } from "@/data/steps";
import { formatNumber } from "@/lib/format";

export function SessionPanel() {
  return (
    <section aria-labelledby="sesi-title" className="rounded-xl border bg-card p-4 sm:p-5">
      <h2 id="sesi-title" className="text-lg font-semibold tracking-tight">
        Waktu sesi
      </h2>
      <ul className="mt-2 divide-y">
        {SESSION_PHASES.map((p) => (
          <li key={p.label} className="flex items-center justify-between gap-3 py-2.5 text-sm">
            <span>{p.label}</span>
            <span className="shrink-0 font-mono">{formatNumber(p.minutes)} menit</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{SESSION_NOTE}</p>
    </section>
  );
}
