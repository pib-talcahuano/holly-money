import { ArrowDownLeft, ArrowUpRight, ShieldCheck } from "lucide-react"
import { Badge } from "iglesia-contable"

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="neutral">Borrador</Badge>
      <Badge variant="primary">En revisión</Badge>
      <Badge variant="income">Ingreso</Badge>
      <Badge variant="expense">Egreso</Badge>
      <Badge variant="warn">Pendiente</Badge>
      <Badge variant="role">Tesorero</Badge>
    </div>
  )
}

export function WithDot() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="income" dot>
        Activo
      </Badge>
      <Badge variant="neutral" dot>
        Archivado
      </Badge>
      <Badge variant="warn" dot>
        Por rendir
      </Badge>
      <Badge variant="expense" dot>
        Anulado
      </Badge>
      <Badge variant="primary" dot>
        Aprobada
      </Badge>
    </div>
  )
}

export function WithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="income">
        <ArrowDownLeft />
        Diezmo
      </Badge>
      <Badge variant="expense">
        <ArrowUpRight />
        Servicios básicos
      </Badge>
      <Badge variant="role">
        <ShieldCheck />
        Administrador
      </Badge>
    </div>
  )
}

export function InContext() {
  return (
    <div className="flex w-[380px] items-center justify-between rounded-xl border border-border bg-card px-4 py-3">
      <div className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold">Ofrenda culto dominical</span>
        <span className="text-xs text-muted-foreground">16 mar 2026 · Efectivo</span>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-sm font-bold tabular-nums text-income">$412.300</span>
        <Badge variant="income" dot>
          Ingreso
        </Badge>
      </div>
    </div>
  )
}
