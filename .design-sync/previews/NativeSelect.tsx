import { Label, NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "iglesia-contable"

export function Default() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="select-minister">Ministro encargado</Label>
      <NativeSelect id="select-minister" className="w-full" defaultValue="">
        <NativeSelectOption value="">Seleccionar ministro…</NativeSelectOption>
        <NativeSelectOption value="1">María González — maria@pibtalcahuano.com</NativeSelectOption>
        <NativeSelectOption value="2">Juan Pérez — juan@pibtalcahuano.com</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}

export function Selected() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="select-category">Categoría</Label>
      <NativeSelect id="select-category" className="w-full" defaultValue="ofrendas">
        <NativeSelectOptGroup label="Ingresos">
          <NativeSelectOption value="diezmos">Diezmos</NativeSelectOption>
          <NativeSelectOption value="ofrendas">Ofrendas</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="Egresos">
          <NativeSelectOption value="servicios">Servicios básicos</NativeSelectOption>
          <NativeSelectOption value="remuneraciones">Remuneraciones</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex flex-col items-start gap-3">
      <NativeSelect size="sm" defaultValue="2026">
        <NativeSelectOption value="2026">Año 2026</NativeSelectOption>
      </NativeSelect>
      <NativeSelect defaultValue="2026">
        <NativeSelectOption value="2026">Año 2026</NativeSelectOption>
      </NativeSelect>
      <NativeSelect size="lg" defaultValue="2026">
        <NativeSelectOption value="2026">Año 2026</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}

export function Invalid() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="select-invalid">Método de pago</Label>
      <NativeSelect id="select-invalid" className="w-full" aria-invalid="true" defaultValue="">
        <NativeSelectOption value="">Seleccionar método…</NativeSelectOption>
        <NativeSelectOption value="cash">Efectivo</NativeSelectOption>
        <NativeSelectOption value="transfer">Transferencia</NativeSelectOption>
      </NativeSelect>
      <p className="text-sm text-destructive">Selecciona un método de pago</p>
    </div>
  )
}

export function Disabled() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="select-disabled">Correo de tesorería</Label>
      <NativeSelect id="select-disabled" className="w-full" disabled defaultValue="">
        <NativeSelectOption value="">Sin grupo asignado</NativeSelectOption>
      </NativeSelect>
    </div>
  )
}
