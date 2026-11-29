import { Button, Spinner } from "iglesia-contable"

export function Sizes() {
  return (
    <div className="flex items-center gap-5 text-muted-foreground">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-primary" />
    </div>
  )
}

export function InButton() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>
        <Spinner data-icon="inline-start" />
        Guardando…
      </Button>
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        Generando PDF
      </Button>
    </div>
  )
}

export function LoadingState() {
  return (
    <div className="flex w-[340px] items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 py-6 text-sm text-muted-foreground">
      <Spinner />
      Cargando movimientos…
    </div>
  )
}
