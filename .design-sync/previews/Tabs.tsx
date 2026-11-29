import { ArrowDownLeft, ArrowUpRight, ListFilter } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "iglesia-contable"

export function Default() {
  return (
    <Tabs defaultValue="all" className="w-[380px]">
      <TabsList>
        <TabsTrigger value="all">Todos</TabsTrigger>
        <TabsTrigger value="income">Ingresos</TabsTrigger>
        <TabsTrigger value="expense">Egresos</TabsTrigger>
      </TabsList>
      <TabsContent value="all">
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">Saldo del mes</p>
          <p className="font-heading text-2xl font-extrabold tabular-nums">$1.536.360</p>
        </div>
      </TabsContent>
      <TabsContent value="income">
        <p className="text-sm">Ingresos del mes</p>
      </TabsContent>
      <TabsContent value="expense">
        <p className="text-sm">Egresos del mes</p>
      </TabsContent>
    </Tabs>
  )
}

export function WithIcons() {
  return (
    <Tabs defaultValue="income" className="w-[380px]">
      <TabsList>
        <TabsTrigger value="all">
          <ListFilter className="size-4" />
          Todos
        </TabsTrigger>
        <TabsTrigger value="income">
          <ArrowDownLeft className="size-4 text-income" />
          Ingresos
        </TabsTrigger>
        <TabsTrigger value="expense">
          <ArrowUpRight className="size-4 text-expense" />
          Egresos
        </TabsTrigger>
      </TabsList>
      <TabsContent value="income">
        <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 text-sm">
          <div className="flex justify-between">
            <span>Diezmos</span>
            <span className="font-bold tabular-nums text-income">$3.420.000</span>
          </div>
          <div className="flex justify-between">
            <span>Ofrendas</span>
            <span className="font-bold tabular-nums text-income">$1.392.500</span>
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}

export function DisabledTab() {
  return (
    <Tabs defaultValue="requests" className="w-[380px]">
      <TabsList>
        <TabsTrigger value="requests">Solicitudes</TabsTrigger>
        <TabsTrigger value="budget">Presupuesto</TabsTrigger>
        <TabsTrigger value="settlements" disabled className="opacity-50">
          Rendiciones
        </TabsTrigger>
      </TabsList>
      <TabsContent value="requests">
        <p className="text-sm text-muted-foreground">3 solicitudes pendientes de revisión.</p>
      </TabsContent>
    </Tabs>
  )
}
