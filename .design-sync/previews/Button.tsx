import { Plus, Download, Trash2, Pencil } from "lucide-react"
import { Button } from "iglesia-contable"

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>Registrar movimiento</Button>
      <Button variant="outline">Exportar</Button>
      <Button variant="secondary">Ver detalle</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="destructive">Anular</Button>
      <Button variant="link">Ver todos</Button>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="xs">Extra pequeño</Button>
      <Button size="sm">Pequeño</Button>
      <Button size="lg">Grande</Button>
      <Button>Por defecto</Button>
    </div>
  )
}

export function WithIcons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button>
        <Plus data-icon="inline-start" />
        Nuevo ingreso
      </Button>
      <Button variant="outline">
        <Download data-icon="inline-start" />
        Descargar PDF
      </Button>
      <Button variant="outline" size="icon" aria-label="Editar">
        <Pencil />
      </Button>
      <Button variant="destructive" size="icon-sm" aria-label="Eliminar">
        <Trash2 />
      </Button>
    </div>
  )
}

export function Disabled() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button disabled>Guardar</Button>
      <Button variant="outline" disabled>
        Exportar
      </Button>
    </div>
  )
}
