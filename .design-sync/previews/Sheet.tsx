import {
  Button,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  NativeSelect,
  NativeSelectOption,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle
} from "iglesia-contable"

export function Filters() {
  return (
    <Sheet defaultOpen>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Filtrar movimientos</SheetTitle>
          <SheetDescription>Acota la lista por tipo, categoría y fecha.</SheetDescription>
        </SheetHeader>
        <FieldGroup className="px-4">
          <Field>
            <FieldLabel htmlFor="f-type">Tipo</FieldLabel>
            <NativeSelect id="f-type" defaultValue="INCOME" className="w-full">
              <NativeSelectOption value="">Todos</NativeSelectOption>
              <NativeSelectOption value="INCOME">Ingreso</NativeSelectOption>
              <NativeSelectOption value="EXPENSE">Egreso</NativeSelectOption>
            </NativeSelect>
          </Field>
          <Field>
            <FieldLabel htmlFor="f-category">Categoría</FieldLabel>
            <Input id="f-category" defaultValue="Diezmos" />
          </Field>
          <Field>
            <FieldLabel htmlFor="f-from">Desde</FieldLabel>
            <Input id="f-from" type="date" defaultValue="2026-03-01" />
          </Field>
        </FieldGroup>
        <SheetFooter>
          <Button>Aplicar filtros</Button>
          <SheetClose render={<Button variant="outline" />}>Limpiar</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export function LeftNavigation() {
  const items = ["Panel", "Movimientos", "Solicitudes", "Ministerios", "Presupuestos", "Auditoría"]
  return (
    <Sheet defaultOpen>
      <SheetContent side="left" initialFocus={false}>
        <SheetHeader>
          <SheetTitle>Iglesia Bautista Talcahuano</SheetTitle>
          <SheetDescription>Tesorería 2026</SheetDescription>
        </SheetHeader>
        <nav className="flex flex-col gap-1 px-2">
          {items.map((item, i) => (
            <Button
              key={item}
              variant={i === 1 ? "secondary" : "ghost"}
              className="justify-start"
            >
              {item}
            </Button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

export function BottomSummary() {
  return (
    <Sheet defaultOpen>
      <SheetContent side="bottom" initialFocus={false}>
        <SheetHeader>
          <SheetTitle>Totales de la búsqueda</SheetTitle>
          <SheetDescription>148 movimientos entre enero y marzo de 2026.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4 px-4" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))", paddingBottom: 24 }}>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Ingresos</span>
            <span className="font-heading text-lg font-extrabold tabular-nums text-income">
              $12.430.000
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Egresos</span>
            <span className="font-heading text-lg font-extrabold tabular-nums text-expense">
              $9.815.200
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Saldo</span>
            <span className="font-heading text-lg font-extrabold tabular-nums">$2.614.800</span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
