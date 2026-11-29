import { ArrowDownLeft, ArrowUpRight, FileText, HandCoins, Plus, Users } from "lucide-react"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut
} from "iglesia-contable"

export function QuickActions() {
  return (
    <Command className="w-[420px] ring-1 ring-foreground/10">
      <CommandInput placeholder="Buscar acciones o páginas..." />
      <CommandList>
        <CommandEmpty>Sin resultados.</CommandEmpty>
        <CommandGroup heading="Acciones">
          <CommandItem>
            <Plus />
            Registrar movimiento
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <HandCoins />
            Nueva solicitud de fondos
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Páginas">
          <CommandItem>
            <FileText />
            Movimientos
          </CommandItem>
          <CommandItem>
            <Users />
            Ministerios
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

const results = [
  { id: "1", income: true, title: "Diezmo · María González", amount: "$120.000", date: "01/03/2026" },
  { id: "2", income: true, title: "Ofrenda culto dominical", amount: "$245.000", date: "01/03/2026" },
  { id: "3", income: false, title: "Cuenta de luz · CGE", amount: "$86.430", date: "04/03/2026" },
  { id: "4", income: false, title: "Transferencia Ministerio de jóvenes", amount: "$180.000", date: "06/03/2026" }
]

export function MovementSearch() {
  return (
    <Command shouldFilter={false} className="ring-1 ring-foreground/10" style={{ width: 520 }}>
      <CommandInput placeholder="Buscar movimientos..." value="marzo" readOnly />
      <CommandList>
        <CommandGroup heading="Movimientos (4)">
          {results.map((r) => {
            const Icon = r.income ? ArrowDownLeft : ArrowUpRight
            return (
              <CommandItem key={r.id} value={r.id}>
                <Icon className={r.income ? "text-income" : "text-expense"} />
                <span className="min-w-0 flex-1 truncate">{r.title}</span>
                <span className="font-medium tabular-nums">{r.amount}</span>
                <CommandShortcut>{r.date}</CommandShortcut>
              </CommandItem>
            )
          })}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

export function Empty() {
  return (
    <Command className="w-[420px] ring-1 ring-foreground/10">
      <CommandInput placeholder="Buscar movimientos..." value="xyz" readOnly />
      <CommandList>
        <CommandEmpty>No se encontraron movimientos para «xyz».</CommandEmpty>
        <CommandGroup heading="Páginas">
          <CommandItem>Movimientos</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
