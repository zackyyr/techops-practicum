// app/loading.tsx :
import { SkeletonPageHeading, SkeletonTable } from "@/components/SkeletonBlocks";

export default function Loading() {
  return (
    <div className="space-y-8" role="status" aria-label="Memuat">
      <SkeletonPageHeading />
      <SkeletonTable />
    </div>
  );
}
