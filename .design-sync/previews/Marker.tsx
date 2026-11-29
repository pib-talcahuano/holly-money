import { Info, Lock } from "lucide-react"
import { Marker, MarkerContent, MarkerIcon, Spinner } from "iglesia-contable"

export function Default() {
  return (
    <div className="w-[380px]">
      <Marker>
        <MarkerIcon>
          <Info />
        </MarkerIcon>
        <MarkerContent>Los montos se expresan en pesos chilenos (CLP).</MarkerContent>
      </Marker>
    </div>
  )
}

export function Loading() {
  return (
    <div className="w-[380px]">
      <Marker role="status" aria-live="polite">
        <MarkerIcon>
          <Spinner />
        </MarkerIcon>
        <MarkerContent>Desasignando…</MarkerContent>
      </Marker>
    </div>
  )
}

export function Separator() {
  return (
    <div className="flex w-[380px] flex-col gap-3">
      <Marker variant="separator">
        <MarkerContent>Hoy</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerContent>Lunes 14 de abril</MarkerContent>
      </Marker>
    </div>
  )
}

export function Border() {
  return (
    <div className="w-[380px]">
      <Marker variant="border">
        <MarkerIcon>
          <Lock />
        </MarkerIcon>
        <MarkerContent>
          Período cerrado el 31 mar 2026. <a href="#">Ver auditoría</a>
        </MarkerContent>
      </Marker>
    </div>
  )
}
