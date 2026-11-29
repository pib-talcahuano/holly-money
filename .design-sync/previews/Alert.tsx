import { CalendarClock } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "iglesia-contable"

export function Info() {
  return (
    <Alert className="w-[420px]">
      <AlertTitle>Cierre de mes pendiente</AlertTitle>
      <AlertDescription>
        Los movimientos de marzo 2026 quedarán bloqueados una vez que tesorería cierre el período.
      </AlertDescription>
    </Alert>
  )
}

export function Variants() {
  return (
    <div className="flex w-[420px] flex-col gap-3">
      <Alert variant="info">
        <AlertTitle>Información</AlertTitle>
        <AlertDescription>La solicitud fue enviada a tesorería para su revisión.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Transferencia registrada</AlertTitle>
        <AlertDescription>Se transfirieron $350.000 al Ministerio de Jóvenes.</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>Rendición atrasada</AlertTitle>
        <AlertDescription>
          El Ministerio de Música tiene $120.000 sin rendir hace más de 30 días.
        </AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>No se pudo guardar el movimiento</AlertTitle>
        <AlertDescription>El monto debe ser mayor a cero. Revisa el formulario.</AlertDescription>
      </Alert>
    </div>
  )
}

export function DescriptionOnly() {
  return (
    <Alert variant="warning" className="w-[420px]">
      <AlertDescription>
        Estás viendo la plataforma como Juan Pérez. La sesión de suplantación expira en 30 minutos.
      </AlertDescription>
    </Alert>
  )
}

export function CustomIcon() {
  return (
    <Alert variant="info" icon={CalendarClock} className="w-[420px]">
      <AlertTitle>Recordatorio</AlertTitle>
      <AlertDescription>
        La liquidación de remuneraciones de abril debe registrarse antes del día 5.
      </AlertDescription>
    </Alert>
  )
}
