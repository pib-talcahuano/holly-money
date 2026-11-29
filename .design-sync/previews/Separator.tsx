import { Separator } from "iglesia-contable"

export function Horizontal() {
  return (
    <div className="flex w-[340px] flex-col gap-3">
      <div>
        <p className="text-sm font-semibold">Ministerio de alabanza</p>
        <p className="text-xs text-muted-foreground">Encargado: Daniel Soto</p>
      </div>
      <Separator />
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Presupuesto 2026</span>
        <span className="font-bold tabular-nums">$1.800.000</span>
      </div>
    </div>
  )
}

export function Vertical() {
  return (
    <div className="flex h-6 items-center gap-3 text-sm">
      <span className="text-muted-foreground">Ingresos</span>
      <Separator orientation="vertical" />
      <span className="text-muted-foreground">Egresos</span>
      <Separator orientation="vertical" />
      <span className="text-muted-foreground">Transferencias</span>
    </div>
  )
}
