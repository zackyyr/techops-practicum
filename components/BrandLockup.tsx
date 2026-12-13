// components/BrandLockup.tsx :
import Image from "next/image";
import Link from "next/link";

/** Badge TechOps: kotak hitam dengan prompt kuning. SVG inline, tanpa request tambahan. */
export function TechOpsBadge({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden="true" className="shrink-0">
      <rect width="28" height="28" rx="7" fill="#0a0a0a" />
      <path d="M8.5 10 13.5 14 8.5 18" fill="none" stroke="#ffd700" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 19h5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function UnramLogo({ size = 36, priority = false }: { size?: number; priority?: boolean }) {
  return (
    <Image
      src="/unram-sm.png"
      alt="Logo Universitas Mataram"
      width={size}
      height={size}
      priority={priority}
      className="shrink-0"
    />
  );
}

export function BrandLockup() {
  return (
    <Link
      href="/"
      aria-label="TechOps P05, Universitas Mataram, ke beranda"
      className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <UnramLogo size={32} priority />
      <span aria-hidden="true" className="h-6 w-px bg-border" />
      <TechOpsBadge />
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight">TechOps</span>
        <span className="mt-0.5 text-[11px] font-medium tracking-wide text-muted-foreground">P05 Helper</span>
      </span>
    </Link>
  );
}
