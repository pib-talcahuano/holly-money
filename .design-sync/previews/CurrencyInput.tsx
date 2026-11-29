import { useState } from "react"
import { CurrencyInput, Label } from "iglesia-contable"

export function Default() {
  const [value, setValue] = useState<number | undefined>(1250000)
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="currency-amount">Monto (CLP)</Label>
      <CurrencyInput id="currency-amount" value={value} onChange={setValue} />
    </div>
  )
}

export function Empty() {
  const [value, setValue] = useState<number | undefined>(undefined)
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="currency-empty">Monto del diezmo</Label>
      <CurrencyInput id="currency-empty" placeholder="0" value={value} onChange={setValue} />
    </div>
  )
}

export function Amounts() {
  const [tithe, setTithe] = useState<number | undefined>(85000)
  const [offering, setOffering] = useState<number | undefined>(342500)
  const [budget, setBudget] = useState<number | undefined>(12000000)
  return (
    <div className="flex w-[340px] flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="currency-tithe">Diezmo</Label>
        <CurrencyInput id="currency-tithe" value={tithe} onChange={setTithe} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="currency-offering">Ofrenda</Label>
        <CurrencyInput id="currency-offering" value={offering} onChange={setOffering} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="currency-budget">Presupuesto anual</Label>
        <CurrencyInput id="currency-budget" value={budget} onChange={setBudget} />
      </div>
    </div>
  )
}

export function Invalid() {
  const [value, setValue] = useState<number | undefined>(0)
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="currency-invalid">Monto</Label>
      <CurrencyInput id="currency-invalid" aria-invalid="true" value={value} onChange={setValue} />
      <p className="text-sm text-destructive">El monto debe ser mayor a 0</p>
    </div>
  )
}

export function Disabled() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="currency-disabled">Monto transferido</Label>
      <CurrencyInput id="currency-disabled" disabled value={450000} onChange={() => {}} />
    </div>
  )
}
