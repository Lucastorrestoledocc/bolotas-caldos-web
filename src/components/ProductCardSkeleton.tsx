export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-gray-100 bg-white p-4 sm:p-5">
      <div className="aspect-[4/3] rounded-xl bg-gray-200" />
      <div className="mt-3 h-5 w-3/4 rounded bg-gray-200" />
      <div className="mt-2 h-4 w-full rounded bg-gray-100" />
      <div className="mt-2 h-4 w-1/2 rounded bg-gray-100" />
      <div className="mt-3 flex justify-between">
        <div className="h-6 w-20 rounded bg-gray-200" />
        <div className="h-9 w-9 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}
