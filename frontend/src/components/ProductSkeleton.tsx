import { Skeleton } from "@/components/ui/skeleton";

export function ProductSkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 lg:py-16">
      <Skeleton className="mb-8 h-3 w-48 rounded-none" />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="flex flex-col-reverse gap-4 md:flex-row md:gap-5">
            <div className="flex shrink-0 gap-3 md:flex-col">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="size-16 rounded-none md:size-20" />
              ))}
            </div>
            <Skeleton className="aspect-[4/5] flex-1 rounded-none" />
          </div>
        </div>
        <div className="space-y-5 lg:col-span-5">
          <Skeleton className="h-3 w-24 rounded-none" />
          <Skeleton className="h-14 w-3/4 rounded-none" />
          <Skeleton className="h-8 w-32 rounded-none" />
          <Skeleton className="h-12 w-40 rounded-none" />
          <Skeleton className="h-11 w-48 rounded-none" />
          <div className="grid grid-cols-2 gap-3 pt-4">
            <Skeleton className="h-14 rounded-none" />
            <Skeleton className="h-14 rounded-none" />
          </div>
        </div>
      </div>
    </div>
  );
}
