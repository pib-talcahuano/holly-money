import { Label, PasswordInput } from "iglesia-contable"

export function Default() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="password-empty">Contraseña</Label>
      <PasswordInput id="password-empty" placeholder="Ingresa tu contraseña" />
    </div>
  )
}

export function Filled() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="password-filled">Contraseña</Label>
      <PasswordInput id="password-filled" defaultValue="tesoreria2026" autoComplete="current-password" />
    </div>
  )
}

export function Invalid() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="password-invalid">Confirmar contraseña</Label>
      <PasswordInput id="password-invalid" aria-invalid="true" defaultValue="clave" />
      <p className="text-sm text-destructive">Las contraseñas no coinciden</p>
    </div>
  )
}

export function Disabled() {
  return (
    <div className="flex w-[340px] flex-col gap-2">
      <Label htmlFor="password-disabled">Contraseña</Label>
      <PasswordInput id="password-disabled" disabled defaultValue="tesoreria2026" />
    </div>
  )
}
