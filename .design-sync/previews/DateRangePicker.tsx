import { useEffect, useRef } from "react"
import { DateRangePicker } from "iglesia-contable"

function useOpenOnMount() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    ref.current?.querySelector("button")?.click()
    const t = setTimeout(() => (document.activeElement as HTMLElement | null)?.blur(), 150)
    return () => clearTimeout(t)
  }, [])
  return ref
}

export function Open() {
  const ref = useOpenOnMount()
  return (
    <div ref={ref} style={{ width: 300 }}>
      <DateRangePicker fromName="from" toName="to" defaultFrom="2025-03-01" defaultTo="2025-03-31" />
    </div>
  )
}

export function WithRange() {
  return (
    <div className="flex flex-col gap-1.5" style={{ width: 300 }}>
      <span className="text-sm font-medium">Período</span>
      <DateRangePicker fromName="from" toName="to" defaultFrom="2025-01-01" defaultTo="2025-03-31" />
    </div>
  )
}

export function Empty() {
  return (
    <div className="flex flex-col gap-1.5" style={{ width: 300 }}>
      <span className="text-sm font-medium">Filtrar movimientos por fecha</span>
      <DateRangePicker fromName="from" toName="to" />
    </div>
  )
}
