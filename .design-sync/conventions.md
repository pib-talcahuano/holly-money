## Building with Holly Money

Holly Money is the treasury app of a church in Chile: income and expense movements, tithes,
ministry budgets and spending requests. UI text is **Spanish (es-CL)**; amounts are Chilean pesos
with `.` as thousands separator and no decimals (`$1.250.000`), always `tabular-nums`.

**Setup.** Components are on `window.HollyMoney` (e.g. `const { Button, Card, CardHeader } =
window.HollyMoney`). No provider is needed, except that the `Sidebar*` parts must sit inside
`SidebarProvider` (they throw without it). `TooltipProvider` is optional: it gives a group of
`Tooltip`s one shared delay. Every compound component exports its
parts by prefix (`Card` → `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`,
`CardFooter`; `Dialog` → `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogFooter`…): compose
them, never rebuild them with divs. Overlays (`Dialog`, `Sheet`, `Popover`, `DropdownMenu`,
`Tooltip`) are Base UI roots with `open`/`defaultOpen`/`onOpenChange`, and their triggers take a
`render` prop (not `asChild`). Toasts: mount `<Toaster />` once and call
`window.HollyMoney.toast.success("Movimiento registrado")`. Charts: wrap
`window.HollyMoney.Recharts` primitives (`BarChart`, `Bar`, `XAxis`…) in `ChartContainer`.

**Styling idiom: Tailwind utility classes on the app's theme tokens.** Never hard-code hex colors.
Use these families:

| Purpose | Classes |
|---|---|
| Surfaces | `bg-background` (page), `bg-card` / `bg-surface` (cards), `bg-muted`, `bg-primary-soft` |
| Text | `text-foreground`, `text-muted-foreground`, `text-faint`, `text-primary` |
| Money | `text-income` / `bg-income-surface` / `border-income-border`; `text-expense` / `bg-expense-surface`; `text-warn` / `bg-warn-surface` |
| Lines | `border-border`, `ring-foreground/10` |
| Type | `font-sans` (Manrope, body), `font-heading` (headings and KPI figures, usually `font-extrabold tracking-tight`), `tabular-nums` |
| Radius | `rounded-xl` (cards), `rounded-full` (buttons), `rounded-lg`, `rounded-md` |

Primary actions are `Button` (default variant: violet, rounded-full, bold). Use `variant="outline"`
for secondary actions, `variant="destructive"` for cancel/annul, and `variant="ghost"` inside
toolbars. Field labels are small uppercase (`FieldLabel` already styles them). Dark mode is
`data-theme="dark"` on `<html>`, and every token switches with it.

**Where the truth lives.** Read `components/<Name>/README.md` and `components/index.d.ts` for each
component's props and variants, and `tokens.css` / `components/bundle.css` for every class and
token that exists.

```tsx
const { Card, CardHeader, CardTitle, CardDescription, CardContent, Button } = window.HollyMoney

<Card className="w-[380px]">
  <CardHeader>
    <CardTitle>Resumen de marzo 2026</CardTitle>
    <CardDescription>Ingresos y egresos del mes.</CardDescription>
  </CardHeader>
  <CardContent className="flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">Ingresos</span>
      <span className="font-bold tabular-nums text-income">$4.812.500</span>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">Egresos</span>
      <span className="font-bold tabular-nums text-expense">$3.276.140</span>
    </div>
    <Button className="mt-2">Registrar movimiento</Button>
  </CardContent>
</Card>
```
