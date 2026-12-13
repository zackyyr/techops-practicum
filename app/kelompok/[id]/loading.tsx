// app/kelompok/[id]/loading.tsx :
import {
  SkeletonAllocationCard,
  SkeletonChecklist,
  SkeletonPageHeading,
  SkeletonSummary,
} from "@/components/SkeletonBlocks";

export default function Loading() {
  return (
    <div className="mx-auto max-w-4xl space-y-6" role="status" aria-label="Memuat">
      <SkeletonPageHeading />
      <SkeletonSummary />
      <div className="space-y-4 lg:space-y-6">
        <SkeletonAllocationCard />
        <SkeletonChecklist />
      </div>
    </div>
  );
}
