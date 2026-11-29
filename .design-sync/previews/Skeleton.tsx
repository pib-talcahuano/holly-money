import { Skeleton } from "iglesia-contable"

export function PageHeader() {
  return (
    <div style={{ width: 520 }} className="flex items-start justify-between gap-4">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-36" />
        <Skeleton className="h-4 w-56" />
      </div>
      <Skeleton className="h-9 w-40" />
    </div>
  )
}

export function KpiCards() {
  return (
    <div style={{ width: 520 }} className="flex gap-3.5">
      <Skeleton className="h-[124px] flex-[2.4_1_460px] rounded-[18px]" />
      <Skeleton className="h-[124px] flex-[1_1_240px] rounded-[18px]" />
    </div>
  )
}

export function TableRows() {
  return (
    <div style={{ width: 520 }} className="flex flex-col gap-3">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-9 rounded-full" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-48" />
            <Skeleton className="h-3 w-28" />
          </div>
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  )
}
