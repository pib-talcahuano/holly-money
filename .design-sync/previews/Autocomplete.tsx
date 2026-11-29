import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  Field,
  FieldLabel
} from "iglesia-contable"

type NameSuggestion = { name: string; count: number }

const names: NameSuggestion[] = [
  { name: "María González", count: 24 },
  { name: "María José Riquelme", count: 9 },
  { name: "Mario Sepúlveda", count: 3 },
  { name: "Marta Fuentealba", count: 1 }
]

export function DeliveredBy() {
  return (
    <Field className="w-[340px]">
      <FieldLabel htmlFor="delivered-by">Entregado por</FieldLabel>
      <Autocomplete
        items={names}
        defaultOpen
        defaultValue="Mar"
        itemToStringValue={(item: NameSuggestion) => item.name}
      >
        <AutocompleteInput id="delivered-by" placeholder="Opcional" showTrigger={false} />
        <AutocompleteContent>
          <AutocompleteList>
            {(item: NameSuggestion) => (
              <AutocompleteItem key={item.name} value={item}>
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                <span className="text-xs text-muted-foreground">
                  {item.count === 1 ? "1 vez" : `${item.count} veces`}
                </span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  )
}

const purposes = [
  "Materiales para campamento de jóvenes",
  "Arriendo de bus para retiro",
  "Colaciones escuela dominical",
  "Insumos de sonido para culto"
]

export function RecentPurposes() {
  return (
    <Field className="w-[380px]">
      <FieldLabel htmlFor="purpose">Propósito</FieldLabel>
      <Autocomplete items={purposes} defaultOpen>
        <AutocompleteInput id="purpose" placeholder="Ej: Materiales para campamento de jóvenes" />
        <AutocompleteContent>
          <AutocompleteEmpty>Sin coincidencias</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  )
}

export function NoMatches() {
  return (
    <Field className="w-[380px]">
      <FieldLabel htmlFor="purpose-empty">Propósito</FieldLabel>
      <Autocomplete items={purposes} defaultOpen defaultValue="Ofrenda misionera">
        <AutocompleteInput id="purpose-empty" />
        <AutocompleteContent>
          <AutocompleteEmpty>Sin coincidencias</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </Field>
  )
}
