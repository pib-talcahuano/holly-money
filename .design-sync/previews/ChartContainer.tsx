import { ChartContainer, ChartTooltip, ChartTooltipContent, Recharts } from "iglesia-contable"

const { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } = Recharts

const monthly = [
  { name: "Ene", income: 3850000, expense: 2910000 },
  { name: "Feb", income: 4120000, expense: 3340000 },
  { name: "Mar", income: 4812500, expense: 3276140 },
  { name: "Abr", income: 4390000, expense: 3980000 },
  { name: "May", income: 5025000, expense: 3615000 },
  { name: "Jun", income: 4675000, expense: 4120000 }
]

const clp = (n: number) => "$" + Math.round(n).toLocaleString("es-CL")

function ClpRow(value: unknown, name: unknown, item: { color?: string }) {
  const label = name === "income" ? "Ingresos" : name === "expense" ? "Egresos" : String(name)
  return (
    <div className="flex w-full items-center gap-2">
      <div className="size-[9px] rounded-[3px]" style={{ backgroundColor: item.color }} />
      <span className="flex-1 text-muted-foreground">{label}</span>
      <span className="font-semibold tabular-nums text-foreground" style={{ marginLeft: 16 }}>
        {clp(Number(value))}
      </span>
    </div>
  )
}

const incomeExpenseConfig = {
  income: { label: "Ingresos", color: "var(--income)" },
  expense: { label: "Egresos", color: "var(--expense)" }
}

export function IncomeVsExpense() {
  return (
    <div className="w-full" style={{ maxWidth: 560 }}>
      <div className="mb-2 flex justify-end gap-3">
        {(["income", "expense"] as const).map((key) => (
          <div key={key} className="flex items-center gap-1.5">
            <div
              className="size-[9px] rounded-[3px]"
              style={{ backgroundColor: incomeExpenseConfig[key].color }}
            />
            <span className="text-[11.5px] font-semibold text-muted-foreground">
              {incomeExpenseConfig[key].label}
            </span>
          </div>
        ))}
      </div>
      <div className="h-[170px] w-full">
        <ChartContainer config={incomeExpenseConfig} className="h-full w-full">
          <BarChart data={monthly} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barGap={5}>
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
              tickMargin={6}
              fontSize={10.5}
              fontWeight={700}
              stroke="var(--color-faint)"
            />
            <YAxis hide />
            <ChartTooltip content={<ChartTooltipContent indicator="dashed" />} />
            <Bar isAnimationActive={false} dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} barSize={20} />
            <Bar isAnimationActive={false} dataKey="expense" fill="var(--color-expense)" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  )
}

const balanceConfig = { balance: { label: "Saldo", color: "var(--color-primary)" } }

export function BalanceHistory() {
  let running = 2500000
  const series = monthly.map((m) => {
    running += m.income - m.expense
    return { name: m.name, balance: running }
  })
  return (
    <div className="h-[150px] w-full" style={{ maxWidth: 560 }}>
      <ChartContainer config={balanceConfig} className="h-full w-full">
        <AreaChart data={series} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="dsBalanceFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tickMargin={6}
            fontSize={10.5}
            fontWeight={700}
            stroke="var(--color-faint)"
          />
          <YAxis hide domain={["dataMin", "dataMax"]} />
          <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
          <Area
            isAnimationActive={false}
            type="monotone"
            dataKey="balance"
            stroke="var(--color-primary)"
            fill="url(#dsBalanceFill)"
            strokeWidth={2}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}

const tithes = [420, 385, 512, 468, 530, 495, 610, 455, 520, 575, 490, 640].map((k, i) => ({
  initial: ["e", "f", "m", "a", "m", "j", "j", "a", "s", "o", "n", "d"][i],
  total: k * 1000
}))

export function MonthlyTithes() {
  return (
    <div className="h-[170px] w-full" style={{ maxWidth: 560 }}>
      <ChartContainer
        config={{ total: { label: "Diezmos", color: "var(--primary)" } }}
        className="h-full w-full"
      >
        <BarChart data={tithes} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="initial"
            interval={0}
            tickLine={false}
            axisLine={{ stroke: "var(--color-border)" }}
            tickMargin={6}
            fontSize={10.5}
            fontWeight={700}
            stroke="var(--color-faint)"
          />
          <YAxis hide />
          <Bar isAnimationActive={false} dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} maxBarSize={20} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}

export function WithActiveTooltip() {
  return (
    <div className="h-[170px] w-full" style={{ maxWidth: 560 }}>
      <ChartContainer config={incomeExpenseConfig} className="h-full w-full">
        <BarChart data={monthly} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barGap={5}>
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={{ stroke: "var(--color-border)" }}
            tickMargin={6}
            fontSize={10.5}
            fontWeight={700}
            stroke="var(--color-faint)"
          />
          <YAxis hide />
          <ChartTooltip
            defaultIndex={2}
            active
            content={<ChartTooltipContent indicator="dashed" formatter={ClpRow} />}
          />
          <Bar isAnimationActive={false} dataKey="income" fill="var(--color-income)" radius={[4, 4, 0, 0]} barSize={20} />
          <Bar isAnimationActive={false} dataKey="expense" fill="var(--color-expense)" radius={[4, 4, 0, 0]} barSize={20} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
