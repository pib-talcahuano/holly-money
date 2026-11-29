import { ChevronRight, Church, Mail, MoreHorizontal, Music } from "lucide-react"
import {
  Badge,
  Button,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle
} from "iglesia-contable"

export function Outline() {
  return (
    <Item variant="outline" className="w-[420px]">
      <ItemMedia variant="icon">
        <Mail />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>tesoreria@pibtalcahuano.com</ItemTitle>
        <ItemDescription>Se reenvía a 3 destinatarios de la comisión de finanzas.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Editar
        </Button>
      </ItemActions>
    </Item>
  )
}

export function Variants() {
  return (
    <div className="flex w-[420px] flex-col gap-3">
      <Item variant="default">
        <ItemContent>
          <ItemTitle>Diezmos</ItemTitle>
          <ItemDescription>Variante por defecto, sin borde.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="outline">
        <ItemContent>
          <ItemTitle>Ofrendas</ItemTitle>
          <ItemDescription>Variante con borde.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemContent>
          <ItemTitle>Ofrendas misioneras</ItemTitle>
          <ItemDescription>Variante atenuada para subcategorías.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex w-[420px] flex-col gap-3">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Item key={size} variant="outline" size={size}>
          <ItemContent>
            <ItemTitle>Servicios básicos</ItemTitle>
          </ItemContent>
          <ItemActions>
            <Badge variant="income" dot>
              Activo
            </Badge>
          </ItemActions>
        </Item>
      ))}
    </div>
  )
}

export function MinistryList() {
  const rows = [
    { name: "Ministerio de Música", leader: "Rodrigo Sáez", amount: "$480.000", icon: Music },
    { name: "Ministerio de Jóvenes", leader: "Camila Rojas", amount: "$350.000", icon: Church }
  ]
  return (
    <ItemGroup className="w-[420px]">
      {rows.map((r, i) => (
        <div key={r.name} className="flex flex-col">
          {i > 0 && <ItemSeparator />}
          <Item variant="outline" render={<a href="#" />}>
            <ItemMedia variant="icon">
              <r.icon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{r.name}</ItemTitle>
              <ItemDescription>Encargado: {r.leader}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <span className="text-sm font-bold tabular-nums">{r.amount}</span>
              <ChevronRight className="size-4 text-muted-foreground" />
            </ItemActions>
          </Item>
        </div>
      ))}
    </ItemGroup>
  )
}

export function HeaderFooter() {
  return (
    <Item variant="outline" className="w-[420px]">
      <ItemHeader>
        <Badge variant="warn" dot>
          Pendiente
        </Badge>
        <Button variant="ghost" size="icon-sm" aria-label="Más acciones">
          <MoreHorizontal />
        </Button>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Compra de micrófonos inalámbricos</ItemTitle>
        <ItemDescription>Solicitud del Ministerio de Música para el culto dominical.</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="text-xs text-muted-foreground">12 abr 2026</span>
        <span className="text-sm font-bold tabular-nums text-expense">$215.990</span>
      </ItemFooter>
    </Item>
  )
}
