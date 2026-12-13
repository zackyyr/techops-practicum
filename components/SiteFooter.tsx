// components/SiteFooter.tsx :
import { DATA_UPDATED_AT } from "@/data/groups";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t pb-24 lg:pb-8">
      <div className="mx-auto w-full max-w-7xl px-3 py-6 text-sm leading-relaxed text-muted-foreground sm:px-6">
        <p>
          Sumber: Lembar informasi Praktikum 5 TechOps, 10 Des 2026. Ini bukan panduan resmi; rujukan utama tetap dari pengampu.
        </p>
        <p className="mt-1">Data diperbarui: {DATA_UPDATED_AT}</p>
      </div>
    </footer>
  );
}
