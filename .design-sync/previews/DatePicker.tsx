import { useEffect, useRef } from "react"
import { DatePicker } from "iglesia-contable"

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
    <div ref={ref} style={{ width: 260 }}>
      <DatePicker name="movement_date" defaultValue="2025-03-16T12:00" />
    </div>
  )
}

export function WithValue() {
  return (
    <div className="flex flex-col gap-1.5" style={{ width: 260 }}>
      <span className="text-sm font-medium">Fecha del movimiento</span>
      <DatePicker name="movement_date" defaultValue="2025-03-16T12:00" />
    </div>
  )
}

export function Empty() {
  return (
    <div className="flex flex-col gap-1.5" style={{ width: 260 }}>
      <span className="text-sm font-medium">Fecha de pago</span>
      <DatePicker name="payment_date" />
    </div>
  )
}
