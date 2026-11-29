import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  Input,
  Textarea
} from "iglesia-contable"

export function TextField() {
  return (
    <Field className="w-[340px]">
      <FieldLabel htmlFor="delivered-by">Entregado por</FieldLabel>
      <Input id="delivered-by" placeholder="Nombre de quien entrega" defaultValue="María González" />
      <FieldDescription>Persona que entrega el diezmo u ofrenda.</FieldDescription>
    </Field>
  )
}

export function WithError() {
  return (
    <Field className="w-[340px]" data-invalid="true">
      <FieldLabel htmlFor="amount">Monto</FieldLabel>
      <Input id="amount" aria-invalid="true" defaultValue="0" />
      <FieldError>El monto debe ser mayor a 0</FieldError>
    </Field>
  )
}

export function Fieldset() {
  return (
    <FieldSet className="w-[420px]">
      <FieldLegend>Datos del movimiento</FieldLegend>
      <FieldDescription>Completa la información antes de guardar.</FieldDescription>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="movement-date">Fecha</FieldLabel>
          <Input id="movement-date" type="date" defaultValue="2026-03-01" />
        </Field>
        <Field>
          <FieldLabel htmlFor="notes">Notas</FieldLabel>
          <Textarea id="notes" placeholder="Detalle opcional del movimiento" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}

export function Horizontal() {
  return (
    <Field orientation="horizontal" className="w-[380px]">
      <FieldLabel htmlFor="search">Buscar</FieldLabel>
      <Input id="search" placeholder="Nombre, nota o monto" />
    </Field>
  )
}
