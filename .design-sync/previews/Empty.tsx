import { FileSearch, Plus, UserRound, Users } from "lucide-react"
import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle
} from "iglesia-contable"

export function NoMinistries() {
  return (
    <Empty className="w-[420px]">
      <EmptyMedia>
        <Users className="size-10 text-muted-foreground" />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>Sin ministerios</EmptyTitle>
        <EmptyDescription>Crea el primer ministerio para comenzar.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export function IconMedia() {
  return (
    <Empty className="w-[420px] border border-dashed border-border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <UserRound />
        </EmptyMedia>
        <EmptyTitle>Sin asignaciones</EmptyTitle>
        <EmptyDescription>Aún no hay asignaciones registradas.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}

export function WithAction() {
  return (
    <Empty className="w-[420px] border border-dashed border-border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileSearch />
        </EmptyMedia>
        <EmptyTitle>No hay movimientos este mes</EmptyTitle>
        <EmptyDescription>
          Registra el primer ingreso o egreso de abril 2026 para ver el resumen.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>
          <Plus data-icon="inline-start" />
          Registrar movimiento
        </Button>
      </EmptyContent>
    </Empty>
  )
}
