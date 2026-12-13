// components/SiteHeader.tsx :
import Link from "next/link";
import { LayoutGridIcon } from "lucide-react";
import { BrandLockup } from "@/components/BrandLockup";
import { TutorialButton } from "@/components/TutorialDialog";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
        <BrandLockup />
        <div className="flex items-center gap-2">
          <TutorialButton compact />
          <Link
            href="/#kelompok"
            aria-label="Semua kelompok"
            className="inline-flex h-9 items-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors duration-150 hover:bg-secondary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <LayoutGridIcon className="size-4" />
            <span className="hidden sm:inline">Semua kelompok</span>
          </Link>
        </div>
      </div>
      <div aria-hidden="true" className="h-0.5 bg-brand-yellow" />
    </header>
  );
}
