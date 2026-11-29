import { Input, Label, Textarea } from "iglesia-contable"

export function Default() {
  return <Label htmlFor="label-amount">Monto</Label>
}

export function WithInput() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="label-delivered-by">Entregado por</Label>
      <Input id="label-delivered-by" defaultValue="Juan Pérez" />
    </div>
  )
}

export function WithCheckbox() {
  return (
    <div className="flex items-center gap-2">
      <input id="label-late" type="checkbox" defaultChecked className="peer size-4" style={{ accentColor: "var(--primary)" }} />
      <Label htmlFor="label-late">Registro tardío</Label>
    </div>
  )
}

export function DisabledPeer() {
  return (
    <div className="flex w-[340px] flex-col gap-4">
      <div className="flex items-center gap-2">
        <input id="label-disabled-check" type="checkbox" disabled className="peer size-4" style={{ accentColor: "var(--primary)" }} />
        <Label htmlFor="label-disabled-check">Notificar al ministro</Label>
      </div>
      <div className="group flex flex-col gap-2" data-disabled="true">
        <Label htmlFor="label-disabled-notes">Notas internas</Label>
        <Textarea id="label-disabled-notes" disabled defaultValue="Solo lectura" />
      </div>
    </div>
  )
}
