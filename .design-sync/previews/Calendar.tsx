import { Calendar } from "iglesia-contable"

const esFormatters = {
  formatCaption: (date: Date) =>
    date.toLocaleDateString("es-CL", { month: "long", year: "numeric" }),
  formatWeekdayName: (date: Date) =>
    date.toLocaleDateString("es-CL", { weekday: "short" }).slice(0, 2),
  formatMonthDropdown: (date: Date) => date.toLocaleDateString("es-CL", { month: "short" })
}

export function SingleDate() {
  return (
    <Calendar
      mode="single"
      selected={new Date(2026, 2, 15)}
      defaultMonth={new Date(2026, 2)}
      weekStartsOn={1}
      formatters={esFormatters}
      className="rounded-xl border border-border"
    />
  )
}

export function DateRange() {
  return (
    <Calendar
      mode="range"
      selected={{ from: new Date(2026, 2, 2), to: new Date(2026, 2, 13) }}
      defaultMonth={new Date(2026, 2)}
      weekStartsOn={1}
      formatters={esFormatters}
      className="rounded-xl border border-border"
    />
  )
}

export function DropdownCaption() {
  return (
    <Calendar
      mode="single"
      selected={new Date(2026, 5, 7)}
      defaultMonth={new Date(2026, 5)}
      captionLayout="dropdown"
      startMonth={new Date(2020, 0)}
      endMonth={new Date(2027, 11)}
      weekStartsOn={1}
      formatters={esFormatters}
      className="rounded-xl border border-border"
    />
  )
}

export function DisabledDays() {
  return (
    <Calendar
      mode="single"
      selected={new Date(2026, 2, 8)}
      defaultMonth={new Date(2026, 2)}
      weekStartsOn={1}
      formatters={esFormatters}
      disabled={[{ dayOfWeek: [1, 2, 3, 4, 5, 6] }]}
      footer={
        <p className="pt-2 text-center text-xs text-muted-foreground">
          Solo domingos (cultos con ofrenda)
        </p>
      }
      className="rounded-xl border border-border"
    />
  )
}
