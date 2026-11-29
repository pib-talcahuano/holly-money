import { Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "iglesia-contable"

export function MonthlySummary() {
  return (
    <Card className="w-[380px]">
      <CardHeader>
        <CardTitle>Resumen de marzo 2026</CardTitle>
        <CardDescription>Ingresos y egresos registrados en el mes.</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Ver detalle
          </Button>
        </CardAction>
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
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="font-semibold">Saldo del mes</span>
          <span className="font-heading text-lg font-extrabold tabular-nums">$1.536.360</span>
        </div>
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1">Registrar movimiento</Button>
        <Button variant="outline">Exportar</Button>
      </CardFooter>
    </Card>
  )
}

export function Small() {
  return (
    <Card size="sm" className="w-[280px]">
      <CardHeader>
        <CardTitle>Ministerio de misiones</CardTitle>
        <CardDescription>Presupuesto 2026</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="font-heading text-2xl font-extrabold tabular-nums">$2.400.000</p>
        <p className="text-xs text-muted-foreground">$1.150.000 usado · 48%</p>
      </CardContent>
    </Card>
  )
}
