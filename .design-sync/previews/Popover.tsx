import { Info, SlidersHorizontal } from "lucide-react"
import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger
} from "iglesia-contable"

export function BudgetInfo() {
  return (
    <div className="flex justify-center pt-4">
      <Popover defaultOpen>
        <PopoverTrigger render={<Button variant="outline" />}>
          <Info data-icon="inline-start" />
          Presupuesto
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Ministerio de misiones</PopoverTitle>
            <PopoverDescription>Presupuesto anual 2026</PopoverDescription>
          </PopoverHeader>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Asignado</span>
              <span className="font-semibold tabular-nums">$2.400.000</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Transferido</span>
              <span className="font-semibold tabular-nums text-expense">$1.150.000</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-2">
              <span className="font-semibold">Disponible</span>
              <span className="font-heading font-extrabold tabular-nums">$1.250.000</span>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export function AmountFilter() {
  return (
    <div className="flex justify-center pt-4">
      <Popover defaultOpen>
        <PopoverTrigger render={<Button variant="outline" />}>
          <SlidersHorizontal data-icon="inline-start" />
          Rango de monto
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverHeader>
            <PopoverTitle>Filtrar por monto</PopoverTitle>
            <PopoverDescription>Montos en pesos chilenos.</PopoverDescription>
          </PopoverHeader>
          <div className="grid grid-cols-2 gap-3">
            <Field>
              <FieldLabel htmlFor="amount-min">Mínimo</FieldLabel>
              <Input id="amount-min" defaultValue="$50.000" />
            </Field>
            <Field>
              <FieldLabel htmlFor="amount-max">Máximo</FieldLabel>
              <Input id="amount-max" defaultValue="$500.000" />
            </Field>
          </div>
          <Button size="sm">Aplicar</Button>
        </PopoverContent>
      </Popover>
    </div>
  )
}
