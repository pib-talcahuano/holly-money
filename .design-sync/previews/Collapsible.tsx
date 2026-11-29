import { ChevronRight, Plus } from "lucide-react"
import { Badge, Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "iglesia-contable"

const SUBCATEGORIES = ["Luz", "Agua", "Gas", "Internet"]

function CategoryRow({ open }: { open: boolean }) {
  return (
    <Collapsible defaultOpen={open} style={{ width: 540 }} className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <CollapsibleTrigger
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label={open ? "Contraer subcategorías" : "Expandir subcategorías"}
          >
            <ChevronRight className={open ? "size-4 rotate-90" : "size-4"} />
          </CollapsibleTrigger>
          <span className="text-sm font-semibold">Servicios básicos</span>
          <span className="text-xs text-muted-foreground">{SUBCATEGORIES.length} subcategorías</span>
          <Badge variant="income" dot>
            Activo
          </Badge>
        </div>
        <Button variant="outline" size="sm" className="gap-1.5">
          <Plus className="size-3.5" />
          Subcategoría
        </Button>
      </div>
      <CollapsibleContent className="flex flex-col gap-1.5" style={{ paddingLeft: 32 }}>
        {SUBCATEGORIES.map((name) => (
          <div
            key={name}
            className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-2 text-sm"
          >
            <span>{name}</span>
            <Badge variant="income" dot>
              Activo
            </Badge>
          </div>
        ))}
      </CollapsibleContent>
    </Collapsible>
  )
}

export function Expanded() {
  return <CategoryRow open />
}

export function Collapsed() {
  return <CategoryRow open={false} />
}
