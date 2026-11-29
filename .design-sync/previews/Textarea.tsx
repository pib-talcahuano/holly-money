import { Label, Textarea } from "iglesia-contable"

export function Default() {
  return (
    <div className="flex w-[380px] flex-col gap-2">
      <Label htmlFor="textarea-notes">Notas</Label>
      <Textarea id="textarea-notes" placeholder="Detalle opcional del movimiento" />
    </div>
  )
}

export function Filled() {
  return (
    <div className="flex w-[380px] flex-col gap-2">
      <Label htmlFor="textarea-description">Descripción de la solicitud</Label>
      <Textarea
        id="textarea-description"
        defaultValue="Compra de materiales para el campamento de jóvenes de invierno: colaciones, implementos deportivos y arriendo de bus para 35 personas."
      />
    </div>
  )
}

export function Invalid() {
  return (
    <div className="flex w-[380px] flex-col gap-2">
      <Label htmlFor="textarea-reason">Motivo de anulación</Label>
      <Textarea id="textarea-reason" aria-invalid="true" defaultValue="Error" />
      <p className="text-sm text-destructive">Describe el motivo con al menos 10 caracteres</p>
    </div>
  )
}

export function Disabled() {
  return (
    <div className="flex w-[380px] flex-col gap-2">
      <Label htmlFor="textarea-disabled">Comentario del tesorero</Label>
      <Textarea
        id="textarea-disabled"
        disabled
        defaultValue="Solicitud aprobada. Transferencia programada para el lunes."
      />
    </div>
  )
}
