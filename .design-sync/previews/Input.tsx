import { Input, Label } from "iglesia-contable"

export function Default() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="input-delivered-by">Entregado por</Label>
      <Input id="input-delivered-by" placeholder="Nombre de quien entrega" />
    </div>
  )
}

export function Filled() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="input-description">Descripción</Label>
      <Input id="input-description" defaultValue="Ofrenda culto dominical" />
    </div>
  )
}

export function Types() {
  return (
    <div className="flex w-[340px] flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="input-date">Fecha</Label>
        <Input id="input-date" type="date" defaultValue="2026-03-01" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="input-email">Correo electrónico</Label>
        <Input id="input-email" type="email" defaultValue="tesoreria@pibtalcahuano.com" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="input-search">Buscar</Label>
        <Input id="input-search" type="search" placeholder="Nombre, nota o monto" />
      </div>
    </div>
  )
}

export function Invalid() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="input-invalid">Número de comprobante</Label>
      <Input id="input-invalid" aria-invalid="true" defaultValue="A-00" />
      <p className="text-sm text-destructive">El comprobante debe tener al menos 4 dígitos</p>
    </div>
  )
}

export function Disabled() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="input-disabled">Ministerio</Label>
      <Input id="input-disabled" disabled defaultValue="Ministerio de Jóvenes" />
    </div>
  )
}
